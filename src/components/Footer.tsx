import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-[#060b14] text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-white"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded-md border border-blue-500/30 bg-blue-600/20 text-blue-300"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="4" y="4" width="16" height="16" rx="3" />
                  <path d="M8 9h8" />
                  <path d="M8 13h5" />
                  <path d="M8 17h3" />
                </svg>
              </span>
              <span className="text-lg font-bold tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {SITE_CONFIG.brandTagline}
            </p>
            <p className="text-xs text-slate-400">
              Independent digital-product storefront. Current catalog focuses on
              practical AI marketing workflows for U.S. HVAC businesses, with
              additional niches planned over time.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Products &amp; Info
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SITE_CONFIG.footerResourcesLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 md:col-span-4">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Policies &amp; Support
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {SITE_CONFIG.footerLegalLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-300 transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Direct Contact
              </h2>
              <div className="mt-3 text-sm text-slate-300">
                {SITE_CONFIG.contactEmail ? (
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="text-blue-400 underline underline-offset-4 hover:text-blue-300"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                ) : (
                  <Link
                    href="/contact/"
                    className="text-blue-400 underline underline-offset-4 hover:text-blue-300"
                  >
                    Contact &amp; Inquiry Page
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {SITE_CONFIG.brandName}. Digital Products &amp;
            Workflows.
          </p>
          <p>
            All pricing shown in USD. No automated checkout is active until
            configured.
          </p>
        </div>
      </div>
    </footer>
  );
}
