import Link from "next/link";
import { Container } from "@/components/shared/container";
import { ImageSlot } from "@/components/shared/image-slot";
import { SectionHeading } from "@/components/shared/section-heading";
import { getFeaturedProducts } from "@/features/products/queries";

/** Hidden until featured products exist, so no placeholder products are ever shown. */
export async function FeaturedProducts() {
  const products = await getFeaturedProducts();
  if (products.length === 0) return null;

  return (
    <section className="border-t py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Featured" title="Selected frames" />
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {products.map((p) => (
            <li key={p.id}>
              <Link href={`/products/${p.slug}`} className="group block">
                <ImageSlot asset={{ src: p.imageUrl, alt: p.name }} aspect="aspect-square" sizes="(min-width: 1024px) 270px, 50vw" />
                <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted-foreground">{p.categoryLabel}</p>
                <p className="font-serif text-lg">{p.name}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
