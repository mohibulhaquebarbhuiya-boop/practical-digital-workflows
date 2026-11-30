import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "default" | "blue" | "amber" | "navy" | "outline";
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-slate-800 text-slate-200 border border-slate-700",
  blue: "bg-blue-950/90 text-blue-300 border border-blue-800/80",
  amber: "bg-amber-950/80 text-amber-300 border border-amber-800/70",
  navy: "bg-blue-600/20 text-blue-200 border border-blue-500/40",
  outline: "bg-slate-900 text-slate-300 border border-slate-700",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
