import type { ReactNode } from "react";

interface CTAProps {
  title: string;
  description: string;
  actions: ReactNode;
  tone?: "navy" | "light";
}

export function CTA({
  title,
  description,
  actions,
  tone = "navy",
}: CTAProps) {
  const isNavy = tone === "navy";

  return (
    <div
      className={`rounded-2xl border p-8 sm:p-10 lg:p-12 ${
        isNavy
          ? "border-slate-700/80 bg-[#122036] text-white"
          : "border-slate-800 bg-[#111c2e] text-slate-100"
      }`}
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {description}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-start gap-3">
          {actions}
        </div>
      </div>
    </div>
  );
}
