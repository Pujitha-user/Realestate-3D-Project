import type { HTMLAttributes } from "react";

type GlassPanelProps = HTMLAttributes<HTMLDivElement>;

export function GlassPanel({ className = "", ...props }: GlassPanelProps) {
  return <div className={`glass-panel rounded-2xl ${className}`} {...props} />;
}
