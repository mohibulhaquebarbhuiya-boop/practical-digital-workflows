import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FolderKanban,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ConfigurableActionButton } from "@/components/ConfigurableActionButton";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { FAQ_ITEMS } from "@/data/faqs";
import {
  FREE_CHECKUP_OFFER,
  PAID_WORKFLOW_CATEGORIES,
} from "@/data/products";

export const metadata: Metadata = {
  title: "15 AI Marketing Workflows for HVAC Companies ($9)",
  description:
    "A practical $9 digital product containing 15 AI-assisted marketing workflows built specifically for U.S. HVAC contractors and small-to-medium HVAC businesses.",
  alternates: {
    canonical: "/15-ai-marketing-workflows/",
  },
};

const TARGET_AUDIENCE = [
  {
    title: "HVAC Contractors & Owner-Operators",
    description:
      "Contractors managing fieldwork and customer service who need fast, repeatable marketing workflows.",
  },
  {
    title: "Small & Medium HVAC Businesses",
    description:
      "Local heating and cooling teams that handle marketing in-house without an outside agency.",
  },
  {
    title: "Office Managers & Coordinators",
    description:
      "Staff responsible for keeping business profiles updated, following up with quotes, and communicating with homeowners.",
  },
  {
    title: "HVAC Marketing Beginners",
    description:
      "Business owners who want clear guidance on using AI tools for HVAC marketing without technical jargon.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Choose the Matching Workflow",
    description:
      "Open the digital collection and select the workflow for the specific HVAC marketing task on your list.",
  },
  {
    step: "2",
    title: "Add Your Company Details",
    description:
      "Fill in straightforward fields such as your service area, heating or cooling service focus, and preferred tone.",
  },
  {
    step: "3",
    title: "Run With Your Preferred AI Tool",
    description:
      "Paste the structured workflow into standard AI chat tools you already have access to.",
  },
  {
    step: "4",
    title: "Review, Edit & Publish",
    description:
      "Check the draft for accuracy, adjust any local details, and use it on your website, profile, email, or SMS.",
  },
];

const PRACTICAL_BENEFITS = [
  "Save time drafting everyday HVAC marketing communications",
  "Replace blank-page guesswork with repeatable workflow steps",
  "Keep customer follow-up and seasonal messaging more consistent",
  "Easy for non-technical team members to follow",
  "One-time $9 digital product—not a recurring SaaS subscription",
];

export default function PaidWorkflowsPage() {
  const productFaqs = FAQ_ITEMS.filter((item) =>
    ["Paid Workflows", "Product Access", "Refunds"].includes(item.category)
  );

  return (
    <>
      <Hero
        badge="Digital Product • Price: $9"
        title="15 AI Marketing Workflows for HVAC Companies"
        subtitle="A practical collection of 15 AI-assisted marketing workflows created specifically for U.S. HVAC contractors and local heating and cooling companies. Designed as a standalone one-time digital product—not a software subscription."
        actions={
          <>
            <ConfigurableActionButton
              configKey="PRODUCT_PURCHASE_URL"
              label="Get 15 Workflows — $9"
              variant="primary"
              size="lg"
            />
            <Button href="/free-workflows/" variant="outline" size="lg">
              Try 2 Free Workflows First
            </Button>
          </>
        }
        aside={
          <div className="rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-8">
            <div className="flex items-baseline justify-between border-b border-slate-800 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Digital Product Summary
                </p>
                <p className="mt-1 text-lg font-bold text-slate-50">
                  Complete 15-Workflow Collection
                </p>
              </div>
              <p className="text-3xl font-bold text-white">$9</p>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                  aria-hidden="true"
                />
                <span>15 structured AI marketing workflows for HVAC</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                  aria-hidden="true"
                />
                <span>Clear instructions written in plain American English</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                  aria-hidden="true"
                />
                <span>
                  One-time $9 purchase (separate from HVAC AI Marketing
                  Assistant SaaS)
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                  aria-hidden="true"
                />
                <span>
                  Supported by transparent{" "}
                  <Link
                    href="/refund-policy/"
                    className="font-semibold text-blue-400 underline hover:text-blue-300"
                  >
                    Refund Policy
                  </Link>{" "}
                  terms
                </span>
              </li>
            </ul>
            <div className="mt-6">
              <ConfigurableActionButton
                configKey="PRODUCT_PURCHASE_URL"
                label="Get the 15 Workflows — $9"
                variant="primary"
                fullWidth
              />
            </div>
          </div>
        }
      />

      {/* Who It Is For */}
      <Section background="white">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
          <Users className="h-4 w-4" aria-hidden="true" />
          <span>Who It Is For</span>
        </div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
          Built for U.S. HVAC Businesses
        </h2>
        <p className="mt-3 max-w-2xl text-base text-slate-300">
          Focused on the everyday communication and local visibility tasks that
          small and medium HVAC companies handle weekly.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {TARGET_AUDIENCE.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-800 bg-[#121e31] p-6"
            >
              <h3 className="text-lg font-bold text-slate-50">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* What's Included */}
      <Section background="muted">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-400">
            <FolderKanban className="h-4 w-4" aria-hidden="true" />
            <span>What&apos;s Included</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            What You Receive in This $9 Digital Product
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-300">
            <strong className="text-slate-100">
              15 AI Marketing Workflows for HVAC Companies
            </strong>{" "}
            organizes 15 practical AI-assisted workflows across core marketing
            areas for heating and cooling businesses, with clear inputs and
            review guidance.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {PAID_WORKFLOW_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="flex flex-col rounded-2xl border border-slate-800 bg-[#121e31] p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-800/60 bg-blue-950/80 text-blue-400">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-50">
                {category.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {category.description}
              </p>
              <ul className="mt-5 space-y-2 border-t border-slate-800 pt-4 text-sm text-slate-200">
                {category.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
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
            How to Use the Workflows
          </h2>
          <p className="mt-3 text-base text-slate-300">
            No custom software installation or coding is needed. Use standard AI
            chat tools alongside your existing company information.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step) => (
            <div
              key={step.step}
              className="rounded-xl border border-slate-800 bg-[#121e31] p-5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
                {step.step}
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-50">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Benefits & Price & CTA */}
      <Section background="muted">
        <div className="grid items-center gap-8 rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Badge variant="navy">Benefits</Badge>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Practical Benefits for Busy HVAC Teams
            </h2>
            <p className="mt-3 text-base text-slate-300">
              While no marketing resource can guarantee specific lead counts or
              revenue, organized workflows help your business write and follow
              up more consistently with less wasted effort.
            </p>
            <ul className="mt-6 space-y-3">
              {PRACTICAL_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm text-slate-200 sm:text-base"
                >
                  <ShieldCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0c1524] p-6 lg:col-span-5 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Digital Product Pricing
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">$9</span>
              <span className="text-sm text-slate-300">USD one-time</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Includes full access to{" "}
              <strong className="font-semibold text-slate-100">
                15 AI Marketing Workflows for HVAC Companies
              </strong>{" "}
              once checkout is connected.
            </p>
            <div className="mt-6">
              <ConfigurableActionButton
                configKey="PRODUCT_PURCHASE_URL"
                label="Get the 15 Workflows — $9"
                variant="primary"
                size="lg"
                fullWidth
              />
            </div>
            <p className="mt-4 text-xs text-slate-400">
              Digital product (not SaaS). See our{" "}
              <Link
                href="/refund-policy/"
                className="text-blue-400 underline hover:text-blue-300"
              >
                Refund Policy
              </Link>{" "}
              and{" "}
              <Link
                href="/terms-and-conditions/"
                className="text-blue-400 underline hover:text-blue-300"
              >
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section background="white">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Product &amp; Access Questions
          </h2>
          <p className="mt-2 text-base text-slate-300">
            Answers about what is included, pricing, and digital delivery.
          </p>
        </div>

        <div className="mt-8">
          <FAQ items={productFaqs} />
        </div>
      </Section>

      {/* Related Free Resource & Free Checkup */}
      <Section background="muted">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-8">
            <div>
              <Badge variant="blue">Free Resource</Badge>
              <h2 className="mt-4 text-xl font-bold text-slate-50 sm:text-2xl">
                2 Free AI Marketing Workflows for HVAC Companies
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                Want to test our workflow structure first? Start with GBP
                Content and New Lead Follow-Up at no cost.
              </p>
            </div>
            <div className="mt-6">
              <Button href="/free-workflows/" variant="outline">
                Explore the 2 Free Workflows
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-8">
            <div>
              <Badge variant="amber">Free Service Offer</Badge>
              <h2 className="mt-4 text-xl font-bold text-slate-50 sm:text-2xl">
                {FREE_CHECKUP_OFFER.name}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {FREE_CHECKUP_OFFER.shortDescription}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {FREE_CHECKUP_OFFER.reviewAreas.slice(0, 4).map((area) => (
                  <span
                    key={area.title}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-[#0c1524] px-2.5 py-1 text-xs font-medium text-slate-200"
                  >
                    <ClipboardCheck
                      className="h-3.5 w-3.5 text-blue-400"
                      aria-hidden="true"
                    />
                    {area.title}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6">
              <ConfigurableActionButton
                configKey="CHECKUP_URL"
                label={FREE_CHECKUP_OFFER.ctaLabel}
                variant="primary"
              />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <CTA
            title="Questions About This Digital Product?"
            description="Visit our FAQ or reach out through the Contact page before purchasing."
            actions={
              <Button href="/contact/" variant="outline">
                Contact Us
              </Button>
            }
          />
        </div>
      </Section>
    </>
  );
}
