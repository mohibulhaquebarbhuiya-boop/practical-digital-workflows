import type { Metadata } from "next";
import { CheckCircle2, Clock, Users } from "lucide-react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ConfigurableActionButton } from "@/components/ConfigurableActionButton";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { WorkflowCard } from "@/components/WorkflowCard";
import { FAQ_ITEMS } from "@/data/faqs";
import { FREE_WORKFLOW_DETAILS } from "@/data/products";

export const metadata: Metadata = {
  title: "2 Free AI Marketing Workflows for HVAC Companies",
  description:
    "2 Free AI Marketing Workflows for HVAC Companies—including GBP Content and New Lead Follow-Up—for U.S. heating and cooling businesses.",
  alternates: {
    canonical: "/free-workflows/",
  },
};

const HOW_FREE_WORKS = [
  {
    step: "1",
    title: "Access the Free Resource",
    description:
      "Use the configured access button on this page to retrieve the two-workflow starter guide.",
  },
  {
    step: "2",
    title: "Fill in Your Business Details",
    description:
      "Add your company name, city or service area, and the HVAC service or inquiry details.",
  },
  {
    step: "3",
    title: "Run, Review & Publish",
    description:
      "Generate a draft in your preferred AI chat tool, review it for accuracy, and post or send.",
  },
];

const FREE_BENEFITS = [
  "Test a structured AI marketing workflow at zero cost before purchasing anything",
  "Save time drafting Google Business Profile posts and new inquiry replies",
  "Written in plain American English for non-technical team members",
  "Repeatable format you can reuse across busy service weeks",
];

export default function FreeWorkflowsPage() {
  const freeFaqs = FAQ_ITEMS.filter((item) =>
    ["Free Workflows", "Product Usage"].includes(item.category)
  );

  return (
    <>
      <Hero
        badge="Free Digital Resource • HVAC Marketing"
        title="2 Free AI Marketing Workflows for HVAC Companies"
        subtitle="A practical starter resource for U.S. HVAC contractors and small service businesses. Includes two ready-to-use workflows—GBP Content and New Lead Follow-Up—so you can try our workflow structure firsthand."
        actions={
          <>
            <ConfigurableActionButton
              configKey="FREE_WORKFLOW_URL"
              label="Get the Free Workflows"
              variant="primary"
              size="lg"
            />
            <Button
              href="/15-ai-marketing-workflows/"
              variant="outline"
              size="lg"
            >
              See 15 AI Marketing Workflows ($9)
            </Button>
          </>
        }
      />

      {/* Who it is for + Benefits */}
      <Section background="white">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-800 bg-[#121e31] p-6 lg:col-span-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>Who It Is For</span>
            </div>
            <h2 className="mt-2 text-xl font-bold text-slate-50 sm:text-2xl">
              Built for U.S. HVAC Contractors &amp; Small Teams
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Designed for HVAC owners, office managers, dispatchers, and
              marketing beginners who want straightforward help keeping their
              Google Business Profile active and following up with incoming
              customer leads consistently.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#121e31] p-6 lg:col-span-6 sm:p-8">
            <Badge variant="blue">Practical Benefits</Badge>
            <h2 className="mt-3 text-xl font-bold text-slate-50 sm:text-2xl">
              Why Start With These Two Workflows
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FREE_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* What's Included */}
      <Section background="muted">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            What&apos;s Included
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Two focused workflows built around everyday HVAC marketing tasks.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {FREE_WORKFLOW_DETAILS.map((workflow) => (
            <WorkflowCard key={workflow.id} workflow={workflow} />
          ))}
        </div>
      </Section>

      {/* How It Works */}
      <Section background="white">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>How It Works</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Simple Three-Step Usage
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {HOW_FREE_WORKS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-800 bg-[#121e31] p-6"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-slate-50">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-[#121e31] p-6 text-center sm:p-8">
          <h3 className="text-xl font-bold text-slate-50">
            Ready to Try 2 Free AI Marketing Workflows for HVAC Companies?
          </h3>
          <div className="mt-5 flex justify-center">
            <ConfigurableActionButton
              configKey="FREE_WORKFLOW_URL"
              label="Get the Free Workflows"
              variant="primary"
              size="lg"
            />
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section background="muted">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Common Questions About the Free Workflows
          </h2>
        </div>
        <div className="mt-6">
          <FAQ items={freeFaqs} />
        </div>
      </Section>

      <Section background="white">
        <CTA
          title="Want More Structured HVAC Marketing Workflows?"
          description="Explore 15 AI Marketing Workflows for HVAC Companies for $9 (one-time digital product) or request a Free Website & Online Marketing Checkup."
          actions={
            <>
              <Button
                href="/15-ai-marketing-workflows/"
                variant="primary"
                size="lg"
              >
                View 15 AI Marketing Workflows ($9)
              </Button>
              <ConfigurableActionButton
                configKey="CHECKUP_URL"
                label="Request Your Free Checkup"
                variant="outline"
                size="lg"
              />
            </>
          }
        />
      </Section>
    </>
  );
}
