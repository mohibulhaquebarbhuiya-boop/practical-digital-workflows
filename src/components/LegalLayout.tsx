import type { ReactNode } from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

interface LegalLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function LegalLayout({ title, subtitle, children }: LegalLayoutProps) {
  return (
    <div className="bg-[#09111e] py-12 text-slate-200 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header className="border-b border-slate-800 pb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
            Policy &amp; Legal Information
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-base text-slate-300">{subtitle}</p>
          <p className="mt-4 text-xs text-slate-400">
            Last Updated: {SITE_CONFIG.lastUpdatedDate}
          </p>
        </header>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-300 sm:text-base [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-50 [&_strong]:text-slate-100 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_code]:rounded [&_code]:bg-slate-800 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-xs [&_code]:text-slate-200">
          {children}
        </div>

        <aside className="mt-12 rounded-xl border border-slate-800 bg-[#121e31] p-6 text-sm text-slate-300">
          <p className="font-semibold text-slate-100">Related Policies</p>
          <div className="mt-3 flex flex-wrap gap-4">
            <Link
              href="/privacy-policy/"
              className="text-blue-400 hover:text-blue-300 hover:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions/"
              className="text-blue-400 hover:text-blue-300 hover:underline"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/refund-policy/"
              className="text-blue-400 hover:text-blue-300 hover:underline"
            >
              Refund Policy
            </Link>
            <Link
              href="/contact/"
              className="text-blue-400 hover:text-blue-300 hover:underline"
            >
              Contact Page
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
