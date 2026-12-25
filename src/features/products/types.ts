import type { ImageAsset } from "@/config/images";

export type Product = {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  brand?: string;
  description?: string;
  /** Shown only when set. Never guessed. */
  price?: number;
  images: ImageAsset[];
  specs?: { label: string; value: string }[];
  featured?: boolean;
  /** ISO date, used for "Newest" sorting. */
  addedAt?: string;
};
