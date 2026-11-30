import type { Metadata } from "next";
import { CheckCircle2, Compass, FileCheck2, Target } from "lucide-react";
import { Button } from "@/components/Button";
import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `Learn about ${SITE_CONFIG.brandName}—our digital-product business creating practical AI-assisted marketing workflows and resources for service businesses.`,
  alternates: {
    canonical: "/about/",
  },
};

const FOCUS_PILLARS = [
  {
    title: "Practical Digital Products",
    description:
      "We build downloadable and digitally delivered workflow guides and templates designed for real day-to-day business tasks—not abstract theory.",
    icon: <FileCheck2 className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Structured AI Marketing Workflows",
    description:
      "Each workflow turns recurring writing and customer communication tasks into clear steps that work inside standard AI chat tools.",
    icon: <Compass className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Built to Grow Across Niches",
    description:
      "Our first products focus on U.S. HVAC companies, and our product structure is designed to expand into additional industries over time.",
    icon: <Target className="h-5 w-5" aria-hidden="true" />,
  },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        badge="About Our Digital Product Business"
        title="Practical Digital Marketing Resources Built for Real Businesses"
        subtitle={`${SITE_CONFIG.brandName} publishes straightforward digital products and AI-assisted marketing workflows. Our current product lineup focuses on U.S. HVAC contractors and service companies while supporting expansion into additional niches.`}
      />

      <Section background="white">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-base leading-relaxed text-slate-300 lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              What We Do
            </h2>
            <p>
              Small and medium businesses often know they should post business
              profile updates, follow up promptly with new inquiries, and keep
              customer communication organized—but lack the time to build a
              repeatable process from scratch.
            </p>
            <p>
              We create practical, plain-English digital workflow resources so
              owners and office teams can handle common marketing tasks in
              minutes using AI tools they already have access to, without
              needing complex software setups or agency retainers.
            </p>
            <p>
              Our current digital products focus on the U.S. HVAC market. They
              are standalone digital resources and are separate from the{" "}
              <strong className="font-semibold text-slate-100">
                HVAC AI Marketing Assistant
              </strong>{" "}
              SaaS application.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-8">
              <h3 className="text-lg font-bold text-slate-50">
                Current Catalog &amp; Offers
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-100">
                      2 Free AI Marketing Workflows for HVAC Companies
                    </p>
                    <p className="mt-0.5 text-slate-300">
                      Free starter resource covering GBP Content and New Lead
                      Follow-Up.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-100">
                      15 AI Marketing Workflows for HVAC Companies ($9)
                    </p>
                    <p className="mt-0.5 text-slate-300">
                      One-time digital workflow toolkit (not SaaS).
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-slate-100">
                      Free Website &amp; Online Marketing Checkup
                    </p>
                    <p className="mt-0.5 text-slate-300">
                      Complimentary review covering presentation, mobile UX,
                      visibility, and conversion basics.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section background="muted">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Our Approach to Digital Products
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {FOCUS_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl border border-slate-800 bg-[#121e31] p-6"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-blue-800/60 bg-blue-950/80 text-blue-400">
                {pillar.icon}
              </div>
              <h3 className="text-lg font-bold text-slate-50">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section background="white">
        <CTA
          title="Explore Our Digital Products"
          description="Browse our available workflows or get in touch if you have questions."
          actions={
            <>
              <Button href="/products/" variant="primary" size="lg">
                Browse Products
              </Button>
              <Button href="/contact/" variant="outline" size="lg">
                Contact Us
              </Button>
            </>
          }
        />
      </Section>
    </>
  );
}
