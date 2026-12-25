import Link from "next/link";
import { ImageSlot } from "@/components/shared/image-slot";
import { getCategoryLabel } from "@/config/site";
import type { Product } from "@/features/products/types";
import { formatPrice } from "@/lib/format";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <ImageSlot asset={product.images[0] ?? { src: null, alt: product.name }} aspect="aspect-square" sizes="(min-width: 1024px) 270px, 50vw" />
      <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted-foreground">{getCategoryLabel(product.categorySlug)}</p>
      <h3 className="font-serif text-lg leading-snug">{product.name}</h3>
      {product.brand ? <p className="text-sm text-muted-foreground">{product.brand}</p> : null}
      {product.price !== undefined ? <p className="mt-1 text-sm">{formatPrice(product.price)}</p> : null}
    </Link>
  );
}
