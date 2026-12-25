import { products } from "@/config/products";
import { getCategoryLabel } from "@/config/site";
import type { Product } from "./types";

export type FeaturedProduct = {
  id: string;
  slug: string;
  name: string;
  categoryLabel: string;
  imageUrl: string | null;
};

// Data access is async so this can switch to Supabase without touching the pages.
export async function getAllProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

export async function getFeaturedProducts(): Promise<FeaturedProduct[]> {
  return products
    .filter((p) => p.featured)
    .slice(0, 4)
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      categoryLabel: getCategoryLabel(p.categorySlug),
      imageUrl: p.images[0]?.src ?? null,
    }));
}
