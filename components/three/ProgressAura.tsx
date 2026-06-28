"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getScrollPhases } from "./scroll-utils";

interface ProgressAuraProps {
  scrollProgress: number;
}

export function ProgressAura({ scrollProgress }: ProgressAuraProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const streaks = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i < 48; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = -6 + Math.random() * 12;
      const h = 0.8 + Math.random() * 2.5;
      points.push(new THREE.Vector3(x, y, -1));
      points.push(new THREE.Vector3(x, y + h, -1));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  const riseParticles = useMemo(() => {
    const arr = new Float32Array(120 * 3);
    for (let i = 0; i < 120 * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 12;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!groupRef.current || !ringRef.current) return;
    const time = state.clock.elapsedTime;
    const { progress, scroll } = getScrollPhases(scrollProgress);

    groupRef.current.rotation.z = time * 0.04;
    groupRef.current.position.y = Math.sin(time * 0.35) * 0.15;

    const ringMat = ringRef.current.material as THREE.MeshBasicMaterial;
    ringMat.opacity = progress * 0.45;
    ringRef.current.scale.setScalar(1 + scroll * 0.15);
  });

  const { progress } = getScrollPhases(scrollProgress);
  if (progress <= 0.01) return null;

  return (
    <group ref={groupRef}>
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.2, 0.04, 16, 100, Math.PI * 1.35]} />
        <meshBasicMaterial color="#f5c842" transparent opacity={0.4} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, Math.PI * 0.15]}>
        <torusGeometry args={[2.6, 0.025, 12, 80, Math.PI * 1.1]} />
        <meshBasicMaterial color="#e87a2e" transparent opacity={progress * 0.3} wireframe />
      </mesh>
      <lineSegments geometry={streaks}>
        <lineBasicMaterial color="#f5c842" transparent opacity={progress * 0.35} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[riseParticles, 3]} count={120} />
        </bufferGeometry>
        <pointsMaterial
          color="#f5c842"
          size={0.06}
          transparent
          opacity={progress * 0.5}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
