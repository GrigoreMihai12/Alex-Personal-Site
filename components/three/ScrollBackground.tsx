"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { EnergySparks } from "./EnergySparks";
import { GymEquipment } from "./GymEquipment";
import { FloorGrid } from "./FloorGrid";
import { ProgressAura } from "./ProgressAura";
import { MotivationPulse } from "./MotivationPulse";
import { getScrollPhases } from "./scroll-utils";

function CameraRig({ scrollProgress }: { scrollProgress: number }) {
  useFrame((state) => {
    const { scroll } = getScrollPhases(scrollProgress);
    state.camera.position.z = 8 - scroll * 1.2;
    state.camera.position.y = scroll * 0.6;
    state.camera.lookAt(0, scroll * 0.3, 0);
  });
  return null;
}

function SceneContent({ scrollProgress }: { scrollProgress: number }) {
  return (
    <>
      <MotivationPulse scrollProgress={scrollProgress} />
      <CameraRig scrollProgress={scrollProgress} />
      <EnergySparks scrollProgress={scrollProgress} />
      <FloorGrid scrollProgress={scrollProgress} />
      <GymEquipment scrollProgress={scrollProgress} />
      <ProgressAura scrollProgress={scrollProgress} />
    </>
  );
}

export function ScrollBackground() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [enabled, setEnabled] = useState(false);
  const targetProgress = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 768;

    if (prefersReducedMotion || isMobile) {
      setEnabled(false);
      return;
    }

    setEnabled(true);

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      targetProgress.current =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
    };

    const smoothUpdate = () => {
      setScrollProgress((prev) => {
        const diff = targetProgress.current - prev;
        if (Math.abs(diff) < 0.0005) return targetProgress.current;
        return prev + diff * 0.07;
      });
      rafRef.current = requestAnimationFrame(smoothUpdate);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    rafRef.current = requestAnimationFrame(smoothUpdate);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!enabled) {
    return (
      <div
        className="pointer-events-none fixed inset-0 -z-10 fallback-bg"
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-background/55" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0a0a0a_75%)]" />
      <Canvas
        camera={{ position: [0, 0, 8], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <SceneContent scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>
    </div>
  );
}
