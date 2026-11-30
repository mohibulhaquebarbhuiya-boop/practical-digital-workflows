import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact us regarding 15 AI Marketing Workflows for HVAC Companies, 2 Free AI Marketing Workflows for HVAC Companies, or the Free Website & Online Marketing Checkup.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <>
      <Hero
        badge="Contact & Support"
        title="Get in Touch"
        subtitle="Have a question about our digital marketing workflows, access details, policies, or the Free Website & Online Marketing Checkup? Use the information below to reach out."
      />

      <Section background="white">
        <ContactSection />
      </Section>
    </>
  );
}
