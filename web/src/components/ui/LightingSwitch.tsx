"use client";

import { useAppStore, type LightingTheme } from "@/store/useAppStore";

const themes: { value: LightingTheme; label: string; icon: string }[] = [
  { value: "day", label: "Day", icon: "☼" },
  { value: "sunset", label: "Sunset", icon: "◒" },
  { value: "night", label: "Night", icon: "☾" },
];

export function LightingSwitch() {
  const lighting = useAppStore((state) => state.lighting);
  const setLighting = useAppStore((state) => state.setLighting);

  return (
    <div
      aria-label="Scene lighting"
      className="flex items-center gap-1 rounded-full border border-current/15 p-1"
      role="group"
    >
      {themes.map((theme) => (
        <button
          key={theme.value}
          type="button"
          aria-label={`${theme.label} lighting`}
          aria-pressed={lighting === theme.value}
          onClick={() => setLighting(theme.value)}
          className={`grid size-8 place-items-center rounded-full text-base transition-all duration-300 ${
            lighting === theme.value
              ? "bg-accent text-teal"
              : "text-fg/65 hover:bg-fg/10 hover:text-fg"
          }`}
        >
          <span aria-hidden="true">{theme.icon}</span>
        </button>
      ))}
    </div>
  );
}
