"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getScrollPhases } from "./scroll-utils";

interface EnergySparksProps {
  scrollProgress: number;
  count?: number;
}

export function EnergySparks({ scrollProgress, count = 900 }: EnergySparksProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      speeds[i] = 0.008 + Math.random() * 0.02;
    }

    return { positions, speeds };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current || !materialRef.current) return;

    const time = state.clock.elapsedTime;
    const { energy } = getScrollPhases(scrollProgress);
    const posArray = pointsRef.current.geometry.attributes
      .position as THREE.BufferAttribute;

    for (let i = 0; i < count; i++) {
      let x = posArray.getX(i) + Math.sin(time * 0.4 + i) * 0.003;
      let y = posArray.getY(i) + speeds[i];
      const z = posArray.getZ(i) + Math.cos(time * 0.3 + i * 0.02) * 0.002;

      if (y > 8) {
        y = -8;
        x = (Math.random() - 0.5) * 18;
      }

      posArray.setXYZ(i, x, y, z);
    }

    posArray.needsUpdate = true;
    pointsRef.current.rotation.z = Math.sin(time * 0.15) * 0.05;
    materialRef.current.opacity = energy * 0.75;
    materialRef.current.size = 0.035 + energy * 0.025;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
      </bufferGeometry>
      <pointsMaterial
        ref={materialRef}
        color="#f5c842"
        transparent
        opacity={0.7}
        size={0.05}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
