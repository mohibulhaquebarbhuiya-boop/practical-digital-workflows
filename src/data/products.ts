import type { ActionDestinationKey } from "@/config/site";

export interface DigitalProduct {
  id: string;
  slug: string;
  name: string;
  niche: string;
  badge: string;
  priceLabel: string;
  priceNumeric: number;
  productType: "Free Digital Resource" | "Digital Product";
  shortDescription: string;
  audience: string;
  highlights: string[];
  detailHref: string;
  ctaLabel: string;
  actionConfigKey: ActionDestinationKey;
  featured: boolean;
}

export interface WorkflowPreviewItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  helpsWith: string[];
  inputNeeded: string;
  outputFormat: string;
}

export interface WorkflowCategoryGroup {
  id: string;
  title: string;
  description: string;
  focusAreas: string[];
}

/**
 * Central Digital Product Catalog
 * Structured so products for additional niches and categories can be added
 * by appending entries here without redesigning pages or components.
 */
export const PRODUCTS: DigitalProduct[] = [
  {
    id: "free-2-workflows",
    slug: "free-workflows",
    name: "2 Free AI Marketing Workflows for HVAC Companies",
    niche: "HVAC Marketing",
    badge: "Free Resource",
    priceLabel: "Free",
    priceNumeric: 0,
    productType: "Free Digital Resource",
    shortDescription:
      "A practical starter resource containing two ready-to-use AI marketing workflows for HVAC businesses: GBP Content and New Lead Follow-Up.",
    audience:
      "U.S. HVAC contractors, business owners, and office staff looking to test structured AI workflows on everyday marketing tasks.",
    highlights: [
      "Includes 1. GBP Content",
      "Includes 2. New Lead Follow-Up",
      "Written in plain American English",
      "Step-by-step instructions for standard AI tools",
    ],
    detailHref: "/free-workflows/",
    ctaLabel: "View Free Resource",
    actionConfigKey: "FREE_WORKFLOW_URL",
    featured: true,
  },
  {
    id: "paid-15-workflows",
    slug: "15-ai-marketing-workflows",
    name: "15 AI Marketing Workflows for HVAC Companies",
    niche: "HVAC Marketing",
    badge: "Digital Product",
    priceLabel: "$9",
    priceNumeric: 9,
    productType: "Digital Product",
    shortDescription:
      "A practical collection of 15 AI-assisted marketing workflows designed to help HVAC businesses organize and speed up recurring marketing tasks.",
    audience:
      "Small and medium U.S. HVAC companies, owner-operators, and marketing beginners who want repeatable processes without agency retainers.",
    highlights: [
      "15 structured AI-assisted marketing workflows",
      "Built for local visibility, lead response, and seasonal tasks",
      "Works with standard AI chat tools",
      "One-time $9 digital product (not SaaS)",
    ],
    detailHref: "/15-ai-marketing-workflows/",
    ctaLabel: "View Product",
    actionConfigKey: "PRODUCT_PURCHASE_URL",
    featured: true,
  },
];

export const FREE_WORKFLOW_DETAILS: WorkflowPreviewItem[] = [
  {
    id: "gbp-content",
    number: "Workflow 01",
    title: "GBP Content",
    summary:
      "Helps an HVAC company draft clear, relevant Google Business Profile posts, service updates, and local seasonal descriptions without starting from a blank page.",
    helpsWith: [
      "Drafting regular Google Business Profile updates for heating, cooling, and maintenance services",
      "Highlighting local service areas and seasonal checkups clearly",
      "Keeping business profile messaging consistent and professional",
    ],
    inputNeeded:
      "Your company name, city/service area, and the HVAC service or seasonal topic you want to highlight.",
    outputFormat:
      "Ready-to-review Google Business Profile update copy you can edit and publish directly.",
  },
  {
    id: "new-lead-follow-up",
    number: "Workflow 02",
    title: "New Lead Follow-Up",
    summary:
      "Helps an HVAC team write polite, timely follow-up messages for estimate requests, missed calls, or website inquiries so fewer leads go cold.",
    helpsWith: [
      "Responding quickly to new service or replacement inquiries",
      "Structuring clear, helpful follow-up texts or emails without sounding pushy",
      "Creating a consistent follow-up habit across your office or dispatch team",
    ],
    inputNeeded:
      "Customer inquiry type (repair, tune-up, estimate), urgency, and your preferred booking next step.",
    outputFormat:
      "Clear, customizable follow-up message drafts for SMS or email outreach.",
  },
];

/**
 * Expandable "What's Included" categories for "15 AI Marketing Workflows for HVAC Companies".
 * Individual workflow titles are not fabricated where not supplied in existing project files.
 */
export const PAID_WORKFLOW_CATEGORIES: WorkflowCategoryGroup[] = [
  {
    id: "local-visibility-content",
    title: "Local Visibility & Profile Messaging",
    description:
      "Workflows focused on keeping your local business listings, service descriptions, and community updates clear and current.",
    focusAreas: [
      "Local business profile updates and service highlights",
      "Seasonal heating and cooling service announcements",
      "Clear explanations of core residential and light commercial services",
    ],
  },
  {
    id: "lead-response-customer-comms",
    title: "Lead Follow-Up & Customer Communication",
    description:
      "Workflows designed to help your team reply clearly to inquiries, quote requests, and post-service customer touchpoints.",
    focusAreas: [
      "Structured responses for new service and estimate leads",
      "Polite check-ins on open estimates or seasonal tune-ups",
      "Professional responses to customer feedback and reviews",
    ],
  },
  {
    id: "campaigns-promotions-planning",
    title: "Seasonal Campaigns & Content Planning",
    description:
      "Workflows to organize recurring marketing tasks around spring cooling prep, fall heating readiness, and everyday visibility.",
    focusAreas: [
      "Structuring seasonal maintenance reminders and service offers",
      "Drafting straightforward website, email, and social service posts",
      "Turning common customer questions into helpful educational content",
    ],
  },
];

export const FREE_CHECKUP_OFFER = {
  name: "Free Website & Online Marketing Checkup",
  badge: "Free Service Offer",
  shortDescription:
    "A complimentary review of your website and online presence to identify practical presentation, mobile usability, visibility, and conversion improvements.",
  reviewAreas: [
    {
      title: "Website Presentation",
      description:
        "Clarity of your services, service area messaging, and first-impression trust signals for visitors.",
    },
    {
      title: "Mobile Experience",
      description:
        "How easily visitors on a phone can read your page, tap to call, or request service.",
    },
    {
      title: "Basic Online Visibility",
      description:
        "Foundational page titles, headings, and service information alignment for search visitors.",
    },
    {
      title: "Local Marketing Presence",
      description:
        "Consistency between your website service details and how local customers discover your business.",
    },
    {
      title: "Conversion Opportunities",
      description:
        "Placement and clarity of phone numbers, contact options, and inquiry paths.",
    },
    {
      title: "Basic Digital Marketing Issues",
      description:
        "Common friction points such as unclear calls to action, confusing navigation, or missing next steps.",
    },
  ],
  ctaLabel: "Request Your Free Checkup",
  actionConfigKey: "CHECKUP_URL" as ActionDestinationKey,
};
