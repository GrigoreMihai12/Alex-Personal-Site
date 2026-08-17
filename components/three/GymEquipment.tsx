"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getScrollPhases } from "./scroll-utils";

interface GymEquipmentProps {
  scrollProgress: number;
}

function Barbell({ opacity }: { opacity: number }) {
  if (opacity <= 0.01) return null;

  return (
    <group rotation={[0.4, 0, 0.25]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 4.2, 10]} />
        <meshBasicMaterial color="#b8b8b8" wireframe transparent opacity={opacity * 0.7} />
      </mesh>
      {[-1.55, 1.55].map((x, i) => (
        <group key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <mesh>
            <cylinderGeometry args={[i === 0 ? 0.75 : 0.9, i === 0 ? 0.75 : 0.9, 0.12, 28]} />
            <meshBasicMaterial color="#cfcfcf" wireframe transparent opacity={opacity * 0.55} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[i === 0 ? 0.55 : 0.68, i === 0 ? 0.55 : 0.68, 0.14, 6]} />
            <meshBasicMaterial color="#9a9a9a" wireframe transparent opacity={opacity * 0.35} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function GymEquipment({ scrollProgress }: GymEquipmentProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.elapsedTime;
    const { gym } = getScrollPhases(scrollProgress);
    groupRef.current.rotation.y = time * 0.12;
    groupRef.current.rotation.x = 0.35 + Math.sin(time * 0.25) * 0.08;
    groupRef.current.scale.setScalar(0.85 + gym * 0.35);
  });

  const { gym } = getScrollPhases(scrollProgress);
  if (gym <= 0.01) return null;

  return (
    <group ref={groupRef}>
      <Barbell opacity={gym} />
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          rotation={[Math.PI / 2, 0, (i / 3) * Math.PI * 2]}
          position={[0, 0, -0.5 - i * 0.3]}
        >
          <torusGeometry args={[2.2 - i * 0.45, 0.025, 12, 64]} />
          <meshBasicMaterial
            color={i === 1 ? "#9a9a9a" : "#cfcfcf"}
            transparent
            opacity={gym * (0.35 - i * 0.08)}
            wireframe
          />
        </mesh>
      ))}
    </group>
  );
}
