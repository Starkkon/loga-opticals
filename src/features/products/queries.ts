export type FeaturedProduct = {
  id: string;
  slug: string;
  name: string;
  categoryLabel: string;
  imageUrl: string | null;
};

/** Returns no products until the product database exists. Replace with a Supabase query. */
export async function getFeaturedProducts(): Promise<FeaturedProduct[]> {
  return [];
}
