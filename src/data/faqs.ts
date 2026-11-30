export interface FaqItem {
  id: string;
  category:
    | "Digital Products"
    | "Free Workflows"
    | "Paid Workflows"
    | "Product Access"
    | "Product Usage"
    | "Refunds"
    | "Free Checkup";
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  // Digital Products
  {
    id: "what-are-digital-products",
    category: "Digital Products",
    question: "What are digital products?",
    answer:
      "Digital products are downloadable or electronically delivered resources—such as structured workflow guides, templates, and AI prompt frameworks—that you can use directly in your business without physical shipping or recurring software subscriptions.",
  },
  {
    id: "are-all-products-hvac-only",
    category: "Digital Products",
    question: "Are your digital products only for HVAC companies?",
    answer:
      "Our current digital workflow collection is focused on HVAC businesses, while our platform and catalog are structured to expand into additional business niches and service industries over time.",
  },
  {
    id: "is-this-the-saas",
    category: "Digital Products",
    question:
      "Is the $9 workflow product the same as the HVAC AI Marketing Assistant SaaS?",
    answer:
      "No. 15 AI Marketing Workflows for HVAC Companies ($9) is a standalone one-time digital product. HVAC AI Marketing Assistant is a separate SaaS application and is not sold or billed through this digital-product website.",
  },

  // Free Workflows
  {
    id: "what-in-free-resource",
    category: "Free Workflows",
    question: "What is included in 2 Free AI Marketing Workflows for HVAC Companies?",
    answer:
      "It includes two practical workflows: (1) GBP Content for drafting Google Business Profile updates, and (2) New Lead Follow-Up for writing consistent, polite follow-ups to new customer inquiries.",
    linkLabel: "View 2 Free AI Marketing Workflows for HVAC Companies",
    linkHref: "/free-workflows/",
  },
  {
    id: "how-access-free-workflows",
    category: "Free Workflows",
    question: "How do I access the free workflows?",
    answer:
      "Use the access button on the Free Workflows page once the destination URL (FREE_WORKFLOW_URL) is configured in the site settings before live launch.",
    linkLabel: "Go to Free Workflows",
    linkHref: "/free-workflows/",
  },

  // Paid Workflows
  {
    id: "what-in-15-workflow-product",
    category: "Paid Workflows",
    question: "What is included in 15 AI Marketing Workflows for HVAC Companies?",
    answer:
      "It is a $9 one-time digital toolkit of 15 structured AI-assisted marketing workflows tailored to HVAC businesses—covering areas such as local visibility messaging, lead follow-up and customer communication, and seasonal campaign planning.",
    linkLabel: "View 15 AI Marketing Workflows for HVAC Companies",
    linkHref: "/15-ai-marketing-workflows/",
  },
  {
    id: "how-much-cost",
    category: "Paid Workflows",
    question: "How much does 15 AI Marketing Workflows for HVAC Companies cost?",
    answer:
      "It is priced at $9 USD as a one-time digital product purchase with no ongoing subscription fees.",
  },

  // Product Access
  {
    id: "how-receive-product",
    category: "Product Access",
    question: "How will I receive my digital product after purchase?",
    answer:
      "Once an external checkout or digital delivery link (PRODUCT_PURCHASE_URL) is connected, completed orders will deliver digital access directly through that configured platform. No automated payment gateway is active on this site yet.",
  },
  {
    id: "what-happens-after-purchase",
    category: "Product Access",
    question: "What happens after checkout is completed?",
    answer:
      "When the live purchase URL is connected, the checkout provider sends your digital access or download instructions immediately after payment confirmation.",
  },

  // Product Usage
  {
    id: "need-advanced-ai",
    category: "Product Usage",
    question: "Do I need advanced AI experience to use these workflows?",
    answer:
      "No. Each workflow is written in plain American English with step-by-step instructions so a business owner, office manager, or marketing beginner can enter basic company details and generate usable drafts.",
  },
  {
    id: "how-use-workflows",
    category: "Product Usage",
    question: "How do I use the workflows day to day?",
    answer:
      "Select the workflow matching the task you need to complete, fill in your company details and service focus, run it in your preferred AI chat tool, and review and personalize the output before publishing or sending.",
  },

  // Refunds
  {
    id: "refund-policy-faq",
    category: "Refunds",
    question: "What is your refund policy for digital products?",
    answer:
      "Please review our dedicated Refund Policy page for details on digital product eligibility, required order information, and how to submit a request.",
    linkLabel: "Read our Refund Policy",
    linkHref: "/refund-policy/",
  },

  // Free Checkup
  {
    id: "what-is-free-checkup",
    category: "Free Checkup",
    question: "What is the Free Website & Online Marketing Checkup?",
    answer:
      "The Free Website & Online Marketing Checkup is a complimentary review of your business website and online marketing presence designed to point out practical usability, visibility, and conversion improvements.",
  },
  {
    id: "what-checkup-covers",
    category: "Free Checkup",
    question: "What areas can the checkup review?",
    answer:
      "It can review website presentation, mobile experience, basic online visibility, local marketing presence, conversion opportunities, and common digital marketing issues.",
  },
];

export const HOME_FAQ_IDS = [
  "what-are-digital-products",
  "what-in-free-resource",
  "what-in-15-workflow-product",
  "need-advanced-ai",
  "what-is-free-checkup",
];
