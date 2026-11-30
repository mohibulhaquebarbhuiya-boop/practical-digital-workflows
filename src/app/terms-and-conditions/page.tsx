import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms & Conditions governing website use and digital products offered by ${SITE_CONFIG.brandName}.`,
  alternates: {
    canonical: "/terms-and-conditions/",
  },
};

export default function TermsPage() {
  return (
    <LegalLayout
      title="Terms & Conditions"
      subtitle={`These Terms & Conditions govern your use of this website and digital products offered by ${SITE_CONFIG.brandName} (${SITE_CONFIG.legalBusinessName}).`}
    >
      <section>
        <h2>1. Website Use</h2>
        <p>
          By accessing or using this website, you agree to use it only for
          lawful business or informational purposes. You agree not to interfere
          with website security, attempt unauthorized access, or redistribute
          website content in an unlawful manner.
        </p>
      </section>

      <section>
        <h2>2. Digital Products &amp; Scope</h2>
        <p>
          Our digital products—including current releases such as{" "}
          <strong>2 Free AI Marketing Workflows for HVAC Companies</strong> and{" "}
          <strong>15 AI Marketing Workflows for HVAC Companies</strong> ($9)—are
          standalone informational and workflow resources. Unless explicitly
          stated otherwise, purchasing a digital product does not include a
          software subscription, custom consulting, or agency management.
        </p>
      </section>

      <section>
        <h2>3. Product Access</h2>
        <p>
          Access to free or paid digital products is delivered electronically
          through the external checkout or delivery platform configured on this
          site once live. You are responsible for providing an accurate email
          address when requesting or purchasing digital products so access links
          can be delivered.
        </p>
      </section>

      <section>
        <h2>4. Permitted Use &amp; Intellectual Property</h2>
        <p>
          All website copy, workflow documentation, templates, and digital
          materials remain the intellectual property of{" "}
          {SITE_CONFIG.brandName} ({SITE_CONFIG.legalBusinessName}). Upon
          receiving or purchasing a digital product, you are granted a
          non-exclusive, non-transferable license to use and adapt the
          materials for your own business operations. You may not resell,
          republish, distribute, or share the raw workflow files as a competing
          product or giveaway without prior written permission.
        </p>
      </section>

      <section>
        <h2>5. User Responsibilities</h2>
        <p>
          Outputs created using AI-assisted workflows should always be reviewed
          and edited by you or your team prior to publication or outreach. You
          are solely responsible for ensuring that your marketing materials,
          claims, pricing, and customer communications comply with applicable
          laws and regulations.
        </p>
      </section>

      <section>
        <h2>6. Payments &amp; Pricing</h2>
        <p>
          Product prices displayed on this website (such as $9 for{" "}
          <strong>15 AI Marketing Workflows for HVAC Companies</strong>) are
          shown in U.S. dollars (USD) and may be updated prior to purchase. When
          checkout is connected via a third-party payment provider, that
          provider&apos;s checkout terms and applicable taxes may apply.
        </p>
      </section>

      <section>
        <h2>7. Refunds</h2>
        <p>
          Refund eligibility and procedures for digital products are explained in
          our{" "}
          <Link
            href="/refund-policy/"
            className="font-semibold text-blue-400 underline hover:text-blue-300"
          >
            Refund Policy
          </Link>
          . Please review that policy before completing a purchase.
        </p>
      </section>

      <section>
        <h2>8. Disclaimers &amp; Limitation of Liability</h2>
        <p>
          Our digital products and any{" "}
          <strong>Free Website &amp; Online Marketing Checkup</strong>{" "}
          feedback are provided on an &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo; basis for general marketing assistance. We do not
          guarantee specific search rankings, lead volumes, revenue, or business
          outcomes. To the maximum extent permitted by law in{" "}
          {SITE_CONFIG.businessJurisdiction}, {SITE_CONFIG.brandName} shall not
          be liable for indirect, incidental, or consequential damages arising
          from your use of this website or digital products.
        </p>
      </section>

      <section>
        <h2>9. Changes to Products or Terms</h2>
        <p>
          We may update our product catalog, pricing, or these Terms &amp;
          Conditions from time to time. Continued use of the website after
          changes are posted constitutes acceptance of the updated terms.
        </p>
      </section>

      <section>
        <h2>10. Contact Information</h2>
        <p>
          For questions regarding these Terms &amp; Conditions, please reach out
          via{" "}
          {SITE_CONFIG.contactEmail ? (
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-blue-400 underline hover:text-blue-300"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          ) : (
            <Link
              href="/contact/"
              className="font-semibold text-blue-400 underline hover:text-blue-300"
            >
              our Contact page
            </Link>
          )}
          .
        </p>
      </section>
    </LegalLayout>
  );
}
