import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { FAQ_ITEMS, type FaqItem } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Frequently asked questions about our digital products, 2 Free AI Marketing Workflows for HVAC Companies, 15 AI Marketing Workflows for HVAC Companies ($9), access, usage, refunds, and the Free Website & Online Marketing Checkup.",
  alternates: {
    canonical: "/faq/",
  },
};

const FAQ_CATEGORIES: FaqItem["category"][] = [
  "Digital Products",
  "Free Workflows",
  "Paid Workflows",
  "Product Access",
  "Product Usage",
  "Refunds",
  "Free Checkup",
];

export default function FaqPage() {
  return (
    <>
      <Hero
        badge="Frequently Asked Questions"
        title="Questions & Answers About Our Digital Products"
        subtitle="Genuine, straightforward answers covering our digital products, free and paid workflows, product access, usage, refunds, and the Free Website & Online Marketing Checkup."
      />

      <Section background="white">
        <div className="space-y-12">
          {FAQ_CATEGORIES.map((category) => {
            const categoryItems = FAQ_ITEMS.filter(
              (item) => item.category === category
            );
            if (categoryItems.length === 0) return null;

            return (
              <div key={category}>
                <h2 className="mb-4 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                  {category}
                </h2>
                <FAQ items={categoryItems} allowMultiple />
              </div>
            );
          })}
        </div>
      </Section>

      <Section background="muted">
        <CTA
          title="Still Have a Question?"
          description="Visit our Contact page or browse our product catalog for full details."
          actions={
            <>
              <Button href="/contact/" variant="primary" size="lg">
                Contact Us
              </Button>
              <Button href="/products/" variant="outline" size="lg">
                Browse Products
              </Button>
            </>
          }
        />
      </Section>
    </>
  );
}
