import { CheckCircle2 } from "lucide-react";
import type { WorkflowPreviewItem } from "@/data/products";
import { Badge } from "./Badge";

interface WorkflowCardProps {
  workflow: WorkflowPreviewItem;
}

export function WorkflowCard({ workflow }: WorkflowCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-8">
      <div>
        <Badge variant="blue">{workflow.number}</Badge>
        <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
          {workflow.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {workflow.summary}
        </p>

        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            What This Helps With
          </h4>
          <ul className="mt-3 space-y-2.5">
            {workflow.helpsWith.map((point) => (
              <li
                key={point}
                className="flex items-start gap-2.5 text-sm text-slate-200"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dl className="mt-6 grid gap-3 border-t border-slate-800 pt-5 text-xs sm:grid-cols-2">
        <div className="rounded-lg border border-slate-800/90 bg-[#0c1524] p-3">
          <dt className="font-semibold text-slate-200">What You Enter</dt>
          <dd className="mt-1 text-slate-300">{workflow.inputNeeded}</dd>
        </div>
        <div className="rounded-lg border border-slate-800/90 bg-[#0c1524] p-3">
          <dt className="font-semibold text-slate-200">What You Get</dt>
          <dd className="mt-1 text-slate-300">{workflow.outputFormat}</dd>
        </div>
      </dl>
    </article>
  );
}
