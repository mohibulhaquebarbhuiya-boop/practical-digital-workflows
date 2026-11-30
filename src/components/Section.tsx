import type { ReactNode } from "react";

interface SectionProps {
  id?: string;
  children: ReactNode;
  background?: "white" | "muted" | "navy";
  className?: string;
  containerClassName?: string;
}

const bgClasses: Record<NonNullable<SectionProps["background"]>, string> = {
  white: "bg-[#09111e] text-slate-100",
  muted: "bg-[#0e1726] text-slate-100 border-y border-slate-800/80",
  navy: "bg-[#122036] text-white border-y border-slate-700/60",
};

export function Section({
  id,
  children,
  background = "white",
  className = "",
  containerClassName = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-14 sm:py-20 ${bgClasses[background]} ${className}`}
    >
      <div
        className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
