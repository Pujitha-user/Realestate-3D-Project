"use client";

import dynamic from "next/dynamic";
import { SceneLoading } from "@/components/scene/SceneLoading";

const Scene = dynamic(() => import("@/components/scene/Scene"), {
  ssr: false,
  loading: () => (
    <div className="scene-wash absolute inset-0 animate-pulse" />
  ),
});

export function SceneFrame() {
  return (
    <div className="scene-wash absolute inset-0 overflow-hidden">
      <Scene />
      <SceneLoading />
    </div>
  );
}
