import type { ReactNode } from "react";

export interface FeatureItem {
  title: string;
  description: string;
  icon?: ReactNode;
}

interface FeatureSectionProps {
  heading: string;
  subheading?: string;
  items: FeatureItem[];
  columns?: 2 | 3;
}

export function FeatureSection({
  heading,
  subheading,
  items,
  columns = 3,
}: FeatureSectionProps) {
  const gridCols =
    columns === 2
      ? "grid gap-6 sm:grid-cols-2"
      : "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div>
      <div className="max-w-2xl">
        <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
          {heading}
        </h2>
        {subheading && (
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            {subheading}
          </p>
        )}
      </div>

      <div className={`mt-8 ${gridCols}`}>
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-800 bg-[#121e31] p-6"
          >
            {item.icon && (
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-blue-800/60 bg-blue-950/80 text-blue-400">
                {item.icon}
              </div>
            )}
            <h3 className="text-lg font-semibold text-slate-50">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
