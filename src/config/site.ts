/**
 * Centralized Business, Product CTA, and Legal Configuration
 *
 * Update these values (or set NEXT_PUBLIC_* environment variables)
 * before deploying to production. Empty values are intentionally left
 * unconfigured so no fake URLs, addresses, or emails are displayed.
 */

export const SITE_CONFIG = {
  // Brand & Site Identity (general digital-product business, expandable across niches)
  brandName:
    process.env.NEXT_PUBLIC_BRAND_NAME?.trim() || "Practical Digital Workflows",
  brandTagline:
    "Practical digital products and AI-assisted marketing workflows designed for small businesses and service companies.",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://example.com",

  // Contact & Business Identity Placeholders (do not invent values)
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  legalBusinessName:
    process.env.NEXT_PUBLIC_LEGAL_BUSINESS_NAME?.trim() ||
    "[Legal Business Name — Configure in src/config/site.ts]",
  businessJurisdiction:
    process.env.NEXT_PUBLIC_BUSINESS_JURISDICTION?.trim() ||
    "[State / Jurisdiction — Configure in src/config/site.ts]",
  lastUpdatedDate:
    process.env.NEXT_PUBLIC_POLICIES_UPDATED?.trim() ||
    "[Effective Date — Configure before launch]",

  // Configurable Action URLs (Ready for Gumroad, Payhip, Ko-fi, Lemon Squeezy, Sellfy, or direct checkout)
  PRODUCT_PURCHASE_URL:
    process.env.NEXT_PUBLIC_PRODUCT_PURCHASE_URL?.trim() || "",
  FREE_WORKFLOW_URL:
    process.env.NEXT_PUBLIC_FREE_WORKFLOW_URL?.trim() || "",
  CHECKUP_URL:
    process.env.NEXT_PUBLIC_CHECKUP_URL?.trim() || "",
  CONTACT_FORM_ENDPOINT:
    process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT?.trim() || "",

  // Central map for future digital products across additional niches
  FUTURE_PRODUCT_URLS: {
    // Example: "future-product-id": process.env.NEXT_PUBLIC_FUTURE_PRODUCT_URL?.trim() || "",
  } as Record<string, string>,

  // Optional Future Marketplace Links (leave empty until approved & active)
  marketplaces: {
    gumroad: "",
    payhip: "",
    kofi: "",
    lemonSqueezy: "",
    sellfy: "",
  },

  // Configurable Legal / Policy Placeholders
  refundWindowPlaceholder:
    process.env.NEXT_PUBLIC_REFUND_WINDOW?.trim() ||
    "[Refund Eligibility Window — Configure in src/config/site.ts]",

  // Main Navigation (simple top-level navigation)
  mainNav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products/" },
    { label: "About", href: "/about/" },
    { label: "FAQ", href: "/faq/" },
    { label: "Contact", href: "/contact/" },
  ],

  footerResourcesLinks: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/products/" },
    { label: "2 Free AI Marketing Workflows", href: "/free-workflows/" },
    { label: "15 AI Marketing Workflows ($9)", href: "/15-ai-marketing-workflows/" },
    { label: "About", href: "/about/" },
    { label: "FAQ", href: "/faq/" },
  ],

  footerLegalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms & Conditions", href: "/terms-and-conditions/" },
    { label: "Refund Policy", href: "/refund-policy/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;

export type ActionDestinationKey =
  | "PRODUCT_PURCHASE_URL"
  | "FREE_WORKFLOW_URL"
  | "CHECKUP_URL";

export function getActionDestination(key: ActionDestinationKey): string {
  return SITE_CONFIG[key];
}

export function getFutureProductDestination(productId: string): string {
  return SITE_CONFIG.FUTURE_PRODUCT_URLS[productId] || "";
}
