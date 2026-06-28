"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getScrollPhases, lerp } from "./scroll-utils";

interface MotivationPulseProps {
  scrollProgress: number;
}

export function MotivationPulse({ scrollProgress }: MotivationPulseProps) {
  const lightRef = useRef<THREE.PointLight>(null);
  const ambientRef = useRef<THREE.AmbientLight>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    const { energy, gym, progress, scroll } = getScrollPhases(scrollProgress);

    if (lightRef.current) {
      const intensity = lerp(0.35, 0.85, gym) + progress * 0.4 + energy * 0.2;
      lightRef.current.intensity = intensity + Math.sin(time * 1.2) * 0.08;
      lightRef.current.position.x = Math.sin(time * 0.3) * 3 + scroll * 2;
      lightRef.current.position.y = 2 + Math.cos(time * 0.25) * 1.5;
      const r = lerp(0.96, 0.91, progress);
      const g = lerp(0.78, 0.66, gym);
      lightRef.current.color.setRGB(r, g, 0.26);
    }

    if (ambientRef.current) {
      ambientRef.current.intensity = 0.12 + progress * 0.08;
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} intensity={0.15} />
      <pointLight ref={lightRef} position={[2, 3, 6]} intensity={0.5} color="#f5c842" />
      <pointLight position={[-4, -2, 4]} intensity={0.15} color="#e87a2e" />
    </>
  );
}
