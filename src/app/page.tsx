import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ConfigurableActionButton } from "@/components/ConfigurableActionButton";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { FeatureSection, type FeatureItem } from "@/components/FeatureSection";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { Section } from "@/components/Section";
import { FAQ_ITEMS, HOME_FAQ_IDS } from "@/data/faqs";
import { FREE_CHECKUP_OFFER, PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Practical Digital Products & AI Marketing Workflows",
  description:
    "Official website for practical digital marketing workflows and resources—featuring 2 Free AI Marketing Workflows for HVAC Companies, 15 AI Marketing Workflows for HVAC Companies ($9), and a Free Website & Online Marketing Checkup.",
  alternates: {
    canonical: "/",
  },
};

const TRUST_PILLARS: FeatureItem[] = [
  {
    title: "Transparent Digital Products",
    description:
      "Every resource clearly states what is included, who it is built for, and the exact one-time price—with no hidden subscriptions or inflated claims.",
    icon: <FileCheck2 className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Clear Policies & Honest Support",
    description:
      "Dedicated Privacy Policy, Terms & Conditions, Refund Policy, and Contact pages make it easy to review terms before purchasing.",
    icon: <ShieldCheck className="h-5 w-5" aria-hidden="true" />,
  },
  {
    title: "Built to Expand Across Niches",
    description:
      "Our current catalog begins with practical AI marketing workflows for U.S. HVAC companies and is structured to add resources for more industries over time.",
    icon: <Layers className="h-5 w-5" aria-hidden="true" />,
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Choose a Digital Resource",
    description:
      "Start with a free starter resource or select a paid digital workflow collection that fits your business needs.",
  },
  {
    step: "02",
    title: "Access Through the Delivery Link",
    description:
      "Once checkout or access destinations are connected, receive your digital workflow guide directly with no software installation needed.",
  },
  {
    step: "03",
    title: "Customize & Put Workflows to Work",
    description:
      "Enter your company details, generate drafts with standard AI chat tools, review the copy, and publish or send.",
  },
];

export default function HomePage() {
  const homeFaqs = FAQ_ITEMS.filter((item) => HOME_FAQ_IDS.includes(item.id));

  return (
    <>
      <Hero
        badge="Digital Products & Practical AI Workflows"
        title="Practical Digital Products Built for Real Business Marketing"
        subtitle="We create straightforward, ready-to-use digital marketing workflows and resources designed for busy service businesses. Explore our current catalog for U.S. HVAC companies—built on a growing platform ready for future niches."
        actions={
          <>
            <Button href="/products/" variant="primary" size="lg">
              <span>Explore Digital Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button href="/free-workflows/" variant="outline" size="lg">
              Get 2 Free Workflows
            </Button>
          </>
        }
        aside={
          <div className="rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
              Current Catalog Overview
            </p>
            <h2 className="mt-2 text-lg font-bold text-slate-50">
              Resources Available Today
            </h2>
            <ul className="mt-5 space-y-4">
              <li className="rounded-xl border border-slate-800 bg-[#0c1524] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-blue-400">
                    Free Resource
                  </span>
                  <span className="text-sm font-bold text-slate-100">Free</span>
                </div>
                <p className="mt-1 font-semibold text-slate-50">
                  2 Free AI Marketing Workflows for HVAC Companies
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  1. GBP Content &bull; 2. New Lead Follow-Up
                </p>
              </li>

              <li className="rounded-xl border border-blue-500/40 bg-blue-950/35 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-blue-300">
                    Digital Product
                  </span>
                  <span className="text-base font-bold text-white">$9</span>
                </div>
                <p className="mt-1 font-semibold text-slate-50">
                  15 AI Marketing Workflows for HVAC Companies
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  One-time digital workflow toolkit (not SaaS).
                </p>
              </li>

              <li className="rounded-xl border border-slate-800 bg-[#0c1524] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-amber-300">
                    Free Service
                  </span>
                  <span className="text-sm font-bold text-slate-100">Free</span>
                </div>
                <p className="mt-1 font-semibold text-slate-50">
                  Free Website &amp; Online Marketing Checkup
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Practical review of site presentation, mobile UX, and
                  visibility.
                </p>
              </li>
            </ul>
          </div>
        }
      />

      {/* Featured Products */}
      <Section background="white">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <Badge variant="blue">Featured Digital Products</Badge>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Current Digital Product Lineup
            </h2>
            <p className="mt-2 text-base text-slate-300">
              Our first release focuses on practical AI marketing workflows for
              HVAC contractors and service companies, with additional niches
              planned for future releases.
            </p>
          </div>
          <Link
            href="/products/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 hover:underline"
          >
            <span>View all products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8">
          <ProductGrid products={PRODUCTS} />
        </div>
      </Section>

      {/* Free HVAC Workflows Highlight */}
      <Section background="muted">
        <div className="grid items-center gap-8 rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Badge variant="blue">Free Starter Resource</Badge>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              2 Free AI Marketing Workflows for HVAC Companies
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-300">
              Try two structured marketing workflows at no cost before choosing
              a paid product. Each workflow gives your business a repeatable way
              to draft local updates and follow up with incoming inquiries.
            </p>
            <div className="mt-6 flex flex-wrap items-start gap-3">
              <ConfigurableActionButton
                configKey="FREE_WORKFLOW_URL"
                label="Get the Free Workflows"
                variant="primary"
              />
              <Button href="/free-workflows/" variant="outline">
                View Workflow Details
              </Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="rounded-xl border border-slate-800 bg-[#0c1524] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                1. GBP Content
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-50">
                Google Business Profile Updates
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Draft relevant profile posts, seasonal heating and cooling
                notices, and clear service highlights faster.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0c1524] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                2. New Lead Follow-Up
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-50">
                Consistent Inquiry Follow-Up
              </h3>
              <p className="mt-1.5 text-sm text-slate-300">
                Write polite, timely email or text follow-ups for estimate
                requests and new service inquiries.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* $9 Paid Digital Product Spotlight */}
      <Section background="white">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="navy">Digital Product</Badge>
              <Badge variant="outline">Price: $9</Badge>
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              15 AI Marketing Workflows for HVAC Companies
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              A practical collection of 15 AI-assisted marketing workflows
              designed for U.S. HVAC businesses. This is a standalone one-time
              digital product—not a software subscription and separate from the{" "}
              <strong className="font-semibold text-slate-100">
                HVAC AI Marketing Assistant
              </strong>{" "}
              SaaS application.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-slate-200 sm:text-base">
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                  aria-hidden="true"
                />
                <span>
                  15 structured workflows covering local messaging, lead
                  follow-up, and seasonal planning
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                  aria-hidden="true"
                />
                <span>
                  Written in plain American English for contractors, office
                  teams, and marketing beginners
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-blue-400"
                  aria-hidden="true"
                />
                <span>Simple $9 one-time digital product purchase</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap items-start gap-3">
              <ConfigurableActionButton
                configKey="PRODUCT_PURCHASE_URL"
                label="Get the 15 Workflows — $9"
                variant="primary"
                size="lg"
              />
              <Button
                href="/15-ai-marketing-workflows/"
                variant="outline"
                size="lg"
              >
                Read Product Details
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#121e31] p-7">
              <div className="flex items-baseline justify-between border-b border-slate-800 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Digital Toolkit
                  </p>
                  <p className="mt-1 text-lg font-bold text-slate-50">
                    15 AI Marketing Workflows
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-bold text-white">$9</span>
                  <span className="block text-xs text-slate-400">One-time</span>
                </div>
              </div>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Product Type</dt>
                  <dd className="font-medium text-slate-100">
                    Digital Product (Not SaaS)
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Niche Focus</dt>
                  <dd className="font-medium text-slate-100">
                    U.S. HVAC Companies
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Skill Level</dt>
                  <dd className="font-medium text-slate-100">
                    Beginner-Friendly
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-400">Billing</dt>
                  <dd className="font-medium text-slate-100">
                    One-Time Purchase
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Section>

      {/* Free Website & Online Marketing Checkup */}
      <Section background="muted">
        <div className="rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-10">
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Badge variant="amber">Free Service Offer</Badge>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                {FREE_CHECKUP_OFFER.name}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Would you like a straightforward second opinion on your
                business website? Request a{" "}
                <strong className="font-semibold text-slate-100">
                  Free Website &amp; Online Marketing Checkup
                </strong>{" "}
                to spot practical usability, local visibility, and conversion
                improvements.
              </p>
              <div className="mt-6">
                <ConfigurableActionButton
                  configKey="CHECKUP_URL"
                  label={FREE_CHECKUP_OFFER.ctaLabel}
                  variant="primary"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                Areas the Checkup Can Review
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {FREE_CHECKUP_OFFER.reviewAreas.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-xl border border-slate-800 bg-[#0c1524] p-4"
                  >
                    <div className="flex items-center gap-2">
                      <ClipboardCheck
                        className="h-4 w-4 shrink-0 text-blue-400"
                        aria-hidden="true"
                      />
                      <h4 className="text-sm font-semibold text-slate-100">
                        {area.title}
                      </h4>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                      {area.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* How the Products Work */}
      <Section background="white">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            How Our Digital Products Work
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Simple, repeatable workflows designed for practical use without
            complex software setup.
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-slate-800 bg-[#121e31] p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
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
      </Section>

      {/* Trust-Building Information */}
      <Section background="muted">
        <FeatureSection
          heading="Clear, Transparent Digital Product Publishing"
          subheading="No inflated claims, fake reviews, or confusing fine print—just straightforward digital resources and documented policies."
          items={TRUST_PILLARS}
          columns={3}
        />
      </Section>

      {/* FAQ Preview */}
      <Section background="white">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-base text-slate-300">
              Helpful answers about our digital products, access, and policies.
            </p>
          </div>
          <Link
            href="/faq/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 hover:underline"
          >
            <span>View full FAQ</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8">
          <FAQ items={homeFaqs} />
        </div>
      </Section>

      {/* Final CTA */}
      <Section background="muted">
        <CTA
          title="Explore Our Digital Workflow Products"
          description="Browse the full product catalog, start with 2 Free AI Marketing Workflows for HVAC Companies, or get the 15-workflow digital collection for $9."
          actions={
            <>
              <Button href="/products/" variant="primary" size="lg">
                Browse Products
              </Button>
              <Button href="/free-workflows/" variant="outline" size="lg">
                Get 2 Free Workflows
              </Button>
            </>
          }
        />
      </Section>
    </>
  );
}
