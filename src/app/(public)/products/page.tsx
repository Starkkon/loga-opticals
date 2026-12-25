import type { Metadata } from "next";
import Link from "next/link";
import { ProductCard } from "@/components/catalogue/product-card";
import { ProductFiltersBar } from "@/components/catalogue/product-filters";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { EmptyState } from "@/components/shared/empty-state";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { getCategoryLabel } from "@/config/site";
import { applyFilters, parseFilters, productsHref } from "@/features/products/filters";
import { getAllProducts } from "@/features/products/queries";

export const metadata: Metadata = { title: "Products", description: "Browse eyewear from Loga Optical." };

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ProductsPage({ searchParams }: Props) {
  const filters = parseFilters(await searchParams);
  const all = await getAllProducts();
  const items = applyFilters(all, filters);
  const title = filters.category ? getCategoryLabel(filters.category) : "Our collection";

  return (
    <Container className="py-12 sm:py-20">
      <SectionHeading as="h1" eyebrow="Products" title={title} description="Browse our eyewear. Send us a WhatsApp enquiry about anything you like." />
      <div className="mt-10"><ProductFiltersBar filters={filters} /></div>
      <div className="mt-10">
        {all.length === 0 ? (
          <EmptyState title="Our catalogue is being prepared" description="Products will appear here soon. In the meantime, ask us about our eyewear on WhatsApp or visit the store.">
            <WhatsAppButton />
            <Button asChild variant="outline"><Link href="/contact">Contact us</Link></Button>
          </EmptyState>
        ) : items.length === 0 ? (
          <EmptyState title="No products found" description="Try a different search or category.">
            <Button asChild variant="outline"><Link href={productsHref({})}>Clear filters</Link></Button>
          </EmptyState>
        ) : (
          <>
            <p className="mb-6 text-sm text-muted-foreground" aria-live="polite">{items.length} {items.length === 1 ? "product" : "products"}</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {items.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}
            </ul>
          </>
        )}
      </div>
    </Container>
  );
}
