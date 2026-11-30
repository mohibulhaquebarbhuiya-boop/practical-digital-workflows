import type { DigitalProduct } from "@/data/products";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: DigitalProduct[];
}

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
