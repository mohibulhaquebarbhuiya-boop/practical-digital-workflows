import type { ReactNode } from "react";
import { Badge } from "./Badge";

interface HeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  actions?: ReactNode;
  aside?: ReactNode;
}

export function Hero({
  badge,
  title,
  subtitle,
  actions,
  aside,
}: HeroProps) {
  return (
    <section className="border-b border-slate-800 bg-gradient-to-b from-[#0e192c] to-[#09111e] py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid items-center gap-10 ${
            aside ? "lg:grid-cols-12" : "max-w-3xl"
          }`}
        >
          <div className={aside ? "lg:col-span-7" : ""}>
            {badge && (
              <div className="mb-4">
                <Badge variant="blue">{badge}</Badge>
              </div>
            )}
            <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              {title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {subtitle}
            </p>
            {actions && (
              <div className="mt-8 flex flex-wrap items-start gap-3 sm:gap-4">
                {actions}
              </div>
            )}
          </div>

          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </div>
    </section>
  );
}
