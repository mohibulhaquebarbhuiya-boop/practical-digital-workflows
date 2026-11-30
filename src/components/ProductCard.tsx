import { CheckCircle2 } from "lucide-react";
import type { DigitalProduct } from "@/data/products";
import { Badge } from "./Badge";
import { Button } from "./Button";

interface ProductCardProps {
  product: DigitalProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const isPaid = product.priceNumeric > 0;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-800 bg-[#121e31] p-6 transition-colors hover:border-slate-700 sm:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={isPaid ? "navy" : "blue"}>{product.badge}</Badge>
            <Badge variant="outline">{product.niche}</Badge>
          </div>
          <span className="text-2xl font-bold text-white">
            {product.priceLabel}
          </span>
        </div>

        <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
          {product.name}
        </h3>

        <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">
          {product.productType}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
          {product.shortDescription}
        </p>

        <ul className="mt-6 space-y-2.5 border-t border-slate-800 pt-5">
          {product.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-slate-200"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 border-t border-slate-800 pt-6">
        <Button
          href={product.detailHref}
          variant={isPaid ? "primary" : "outline"}
          size="md"
          className="w-full"
        >
          {product.ctaLabel}
        </Button>
      </div>
    </article>
  );
}
