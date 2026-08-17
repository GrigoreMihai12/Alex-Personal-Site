"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getScrollPhases } from "./scroll-utils";

interface FloorGridProps {
  scrollProgress: number;
}

export function FloorGrid({ scrollProgress }: FloorGridProps) {
  const gridRef = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (!gridRef.current) return;
    const { gym } = getScrollPhases(scrollProgress);
    gridRef.current.position.y = -3.2 + Math.sin(state.clock.elapsedTime * 0.2) * 0.05;

    const materials = Array.isArray(gridRef.current.material)
      ? gridRef.current.material
      : [gridRef.current.material];

    materials.forEach((mat) => {
      const m = mat as THREE.LineBasicMaterial;
      m.transparent = true;
      m.opacity = gym * 0.2;
    });
  });

  const { gym } = getScrollPhases(scrollProgress);
  if (gym <= 0.01) return null;

  return (
    <gridHelper
      ref={gridRef}
      args={[28, 40, "#cfcfcf", "#1a1a1a"]}
      position={[0, -3.2, -2]}
    />
  );
}
