import type { Metadata } from "next";
import { ClipboardCheck } from "lucide-react";
import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { ConfigurableActionButton } from "@/components/ConfigurableActionButton";
import { CTA } from "@/components/CTA";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { Section } from "@/components/Section";
import { FREE_CHECKUP_OFFER, PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: "Digital Products",
  description:
    "Browse our digital product catalog, currently featuring 2 Free AI Marketing Workflows for HVAC Companies and 15 AI Marketing Workflows for HVAC Companies ($9).",
  alternates: {
    canonical: "/products/",
  },
};

export default function ProductsPage() {
  return (
    <>
      <Hero
        badge="Digital Product Catalog"
        title="Digital Products & Practical Marketing Workflows"
        subtitle="Browse our current catalog of downloadable and digitally delivered marketing workflows. Today's releases focus on U.S. HVAC companies, and our catalog architecture is built to add additional niches over time."
      />

      <Section background="white">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Available Products
          </h2>
          <p className="mt-2 text-base text-slate-300">
            Choose our free starter resource or the complete $9 digital
            collection.
          </p>
        </div>

        <ProductGrid products={PRODUCTS} />
      </Section>

      <Section background="muted">
        <div className="rounded-2xl border border-slate-800 bg-[#121e31] p-6 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Badge variant="amber">{FREE_CHECKUP_OFFER.badge}</Badge>
              <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                {FREE_CHECKUP_OFFER.name}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                {FREE_CHECKUP_OFFER.shortDescription}
              </p>
              <div className="mt-6">
                <ConfigurableActionButton
                  configKey="CHECKUP_URL"
                  label={FREE_CHECKUP_OFFER.ctaLabel}
                  variant="primary"
                />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              {FREE_CHECKUP_OFFER.reviewAreas.map((area) => (
                <div
                  key={area.title}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-[#0c1524] p-3.5"
                >
                  <ClipboardCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-100">
                      {area.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section background="white">
        <CTA
          title="Have Questions Before Purchasing?"
          description="Check our frequently asked questions or reach out through the Contact page for straightforward product details."
          tone="light"
          actions={
            <>
              <Button href="/faq/" variant="outline">
                Read the FAQ
              </Button>
              <Button href="/contact/" variant="primary">
                Contact Us
              </Button>
            </>
          }
        />
      </Section>
    </>
  );
}
