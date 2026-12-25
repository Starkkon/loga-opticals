import { siteConfig } from "@/config/site";
import type { Product } from "./types";

export const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
] as const;

export type SortValue = (typeof sortOptions)[number]["value"];
export type ProductFilters = { category?: string; q: string; sort: SortValue };

type RawParams = Record<string, string | string[] | undefined>;
const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export function parseFilters(params: RawParams): ProductFilters {
  const category = siteConfig.categories.find((c) => c.slug === first(params.category))?.slug;
  const q = (first(params.q) ?? "").trim().slice(0, 80);
  const sort = sortOptions.find((o) => o.value === first(params.sort))?.value ?? "newest";
  return { category, q, sort };
}

export function productsHref(filters: Partial<ProductFilters>): string {
  const sp = new URLSearchParams();
  if (filters.category) sp.set("category", filters.category);
  if (filters.q) sp.set("q", filters.q);
  if (filters.sort && filters.sort !== "newest") sp.set("sort", filters.sort);
  const qs = sp.toString();
  return qs ? `/products?${qs}` : "/products";
}

export function applyFilters(items: Product[], { category, q, sort }: ProductFilters): Product[] {
  const needle = q.toLowerCase();
  const filtered = items.filter((p) => {
    if (category && p.categorySlug !== category) return false;
    if (!needle) return true;
    return [p.name, p.brand, p.description].filter(Boolean).join(" ").toLowerCase().includes(needle);
  });
  const byPrice = (a: Product, b: Product, dir: 1 | -1) => {
    if (a.price === undefined && b.price === undefined) return 0;
    if (a.price === undefined) return 1;
    if (b.price === undefined) return -1;
    return (a.price - b.price) * dir;
  };
  return [...filtered].sort((a, b) => {
    switch (sort) {
      case "name-asc": return a.name.localeCompare(b.name);
      case "name-desc": return b.name.localeCompare(a.name);
      case "price-asc": return byPrice(a, b, 1);
      case "price-desc": return byPrice(a, b, -1);
      default: return (b.addedAt ?? "").localeCompare(a.addedAt ?? "");
    }
  });
}
