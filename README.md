# Practical Digital Workflows

## Project Overview

Official digital-product website built for selling and presenting practical AI-assisted marketing workflows and educational digital resources.

Our current product line focuses on U.S. HVAC businesses, while the catalog, components, and configuration architecture are designed so digital products for additional niches can be added without redesigning the site.

> **Product Scope Note:** Digital workflow products offered on this site are standalone digital products and are completely separate from the **HVAC AI Marketing Assistant** SaaS application (`https://hvac-ai-marketing-assistant.netlify.app`).

## Current Products & Offers

- **2 Free AI Marketing Workflows for HVAC Companies** (Free Digital Resource)
  - `1. GBP Content`
  - `2. New Lead Follow-Up`
- **15 AI Marketing Workflows for HVAC Companies** ($9 Digital Product, not SaaS)
- **Free Website & Online Marketing Checkup** (Complimentary Review Offer)

## Technology

- **Framework:** Next.js 15 (App Router with `output: "export"` static generation)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** `lucide-react`

Because `next.config.ts` exports a static build to `out/`, the production output works on standard shared hosting or static hosts without requiring a backend Node.js server.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Static production files are generated in `out/`.

## Configuration & Placeholders

All business identity placeholders, external product links, and policy values are centralized in [`src/config/site.ts`](src/config/site.ts) and can also be overridden via `NEXT_PUBLIC_*` environment variables (see [`.env.example`](.env.example)):

| Key in `src/config/site.ts` | Env Variable Override | Purpose |
| --- | --- | --- |
| `brandName` | `NEXT_PUBLIC_BRAND_NAME` | Public digital-product brand name |
| `siteUrl` | `NEXT_PUBLIC_SITE_URL` | Canonical base URL for metadata, `sitemap.xml`, and `robots.txt` |
| `contactEmail` | `NEXT_PUBLIC_CONTACT_EMAIL` | Business support/contact email address |
| `legalBusinessName` | `NEXT_PUBLIC_LEGAL_BUSINESS_NAME` | Legal entity name displayed on policy pages |
| `businessJurisdiction` | `NEXT_PUBLIC_BUSINESS_JURISDICTION` | Governing jurisdiction displayed in Terms & Conditions |
| `lastUpdatedDate` | `NEXT_PUBLIC_POLICIES_UPDATED` | Effective date displayed on legal pages |
| `refundWindowPlaceholder` | `NEXT_PUBLIC_REFUND_WINDOW` | Refund window displayed in the Refund Policy |
| `PRODUCT_PURCHASE_URL` | `NEXT_PUBLIC_PRODUCT_PURCHASE_URL` | Checkout/marketplace link for *15 AI Marketing Workflows for HVAC Companies* ($9) |
| `FREE_WORKFLOW_URL` | `NEXT_PUBLIC_FREE_WORKFLOW_URL` | Access link for *2 Free AI Marketing Workflows for HVAC Companies* |
| `CHECKUP_URL` | `NEXT_PUBLIC_CHECKUP_URL` | Request/booking link for *Free Website & Online Marketing Checkup* |
| `CONTACT_FORM_ENDPOINT` | `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | Optional form submission endpoint for `/contact/` |
| `FUTURE_PRODUCT_URLS` | — | Keyed URL map for future digital products across additional niches |

### Adding Future Digital Products

Append new entries to `PRODUCTS` in [`src/data/products.ts`](src/data/products.ts) with the appropriate `niche`, `priceLabel`, `detailHref`, and CTA key. They automatically appear in `<ProductGrid />` on `/products/` and wherever `PRODUCTS` is rendered.

## Deployment

Deployment will be handled separately after review and approval.
