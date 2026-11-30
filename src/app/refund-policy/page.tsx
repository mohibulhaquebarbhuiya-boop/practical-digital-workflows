import type { Metadata } from "next";
import Link from "next/link";
import { LegalLayout } from "@/components/LegalLayout";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: `Digital product Refund Policy for ${SITE_CONFIG.brandName}, covering eligibility, request details, and processing.`,
  alternates: {
    canonical: "/refund-policy/",
  },
};

export default function RefundPolicyPage() {
  return (
    <LegalLayout
      title="Refund Policy"
      subtitle={`Clear refund guidelines for digital products offered by ${SITE_CONFIG.brandName} (${SITE_CONFIG.legalBusinessName}).`}
    >
      <section>
        <h2>1. Nature of Digital Products</h2>
        <p>
          Products sold on this website—including{" "}
          <strong>15 AI Marketing Workflows for HVAC Companies</strong> ($9)—are
          digital products delivered electronically rather than physical goods.
          Because digital files and guides can be accessed immediately once
          delivered, refund requests are evaluated according to the eligibility
          guidelines below.
        </p>
      </section>

      <section>
        <h2>2. Eligibility &amp; Refund Window</h2>
        <p>
          Configured Refund Window:{" "}
          <strong>{SITE_CONFIG.refundWindowPlaceholder}</strong>
        </p>
        <p className="mt-3">
          Refund eligibility applies according to the finalized window above and
          in situations such as:
        </p>
        <ul>
          <li>Duplicate purchases of the same digital product made in error.</li>
          <li>
            Verified technical delivery issues where digital access could not
            be provided or restored after contacting support.
          </li>
          <li>
            Requests submitted within the active refund period configured prior
            to live checkout launch.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. How to Request a Refund</h2>
        <p>
          To request a refund or report a delivery problem, please contact us
          with:
        </p>
        <ul>
          <li>Your full name and the email address used for the order.</li>
          <li>The name of the digital product purchased.</li>
          <li>Your order confirmation number or receipt reference.</li>
          <li>
            A brief description of the issue or reason for your refund request.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Processing Approach</h2>
        <p>
          Approved refunds are issued back to the original payment method
          through the payment or marketplace provider used at checkout. Standard
          processing timelines depend on that provider and your financial
          institution.
        </p>
      </section>

      <section>
        <h2>5. Free Resources</h2>
        <p>
          Free offerings—including{" "}
          <strong>2 Free AI Marketing Workflows for HVAC Companies</strong> and
          the <strong>Free Website &amp; Online Marketing Checkup</strong>—carry
          no charge and do not require refunds.
        </p>
      </section>

      <section>
        <h2>6. Contact Method</h2>
        <p>
          Please send refund inquiries via{" "}
          {SITE_CONFIG.contactEmail ? (
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-semibold text-blue-400 underline hover:text-blue-300"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          ) : (
            <span>
              our{" "}
              <Link
                href="/contact/"
                className="font-semibold text-blue-400 underline hover:text-blue-300"
              >
                Contact page
              </Link>{" "}
              (configure <code>contactEmail</code> in{" "}
              <code>src/config/site.ts</code> prior to live checkout launch)
            </span>
          )}
          .
        </p>
      </section>
    </LegalLayout>
  );
}
