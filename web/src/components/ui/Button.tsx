import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-accent text-teal shadow-[0_8px_24px_var(--accent-glow)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_var(--accent-glow)]"
      : "border border-current/30 bg-transparent text-fg hover:bg-fg/5";

  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-3 rounded-full px-6 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 ${styles} ${className}`}
      {...props}
    />
  );
}
