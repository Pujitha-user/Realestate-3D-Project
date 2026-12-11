"use client";

import { useProgress } from "@react-three/drei";

export function SceneLoading() {
  const { active, progress } = useProgress();

  if (!active) return null;

  return (
    <div
      className="absolute inset-0 z-10 grid place-items-center bg-bg/70 backdrop-blur-sm"
      role="status"
      aria-live="polite"
    >
      <div className="w-40 text-center">
        <div className="mb-3 h-px overflow-hidden bg-fg/20">
          <div
            className="h-full bg-accent transition-[width] duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-[9px] uppercase tracking-[0.24em]">Preparing your view</p>
      </div>
    </div>
  );
}
