import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductGallery } from "@/components/catalogue/product-gallery";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { categoryHref, getCategoryLabel } from "@/config/site";
import { getProduct } from "@/features/products/queries";
import { env } from "@/lib/env";
import { formatPrice } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.description?.slice(0, 155) };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();

  const url = `${env.NEXT_PUBLIC_SITE_URL}/products/${product.slug}`;
  const message = `Hello Loga Optical, I would like to enquire about "${product.name}" (${url}).`;

  return (
    <Container className="py-10 sm:py-16">
      <Link href="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> All products
      </Link>
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery images={product.images} name={product.name} />
        <div className="flex flex-col gap-5">
          <Link href={categoryHref(product.categorySlug)} className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
            {getCategoryLabel(product.categorySlug)}
          </Link>
          <h1 className="text-4xl font-medium leading-tight sm:text-5xl">{product.name}</h1>
          {product.brand ? <p className="text-muted-foreground">{product.brand}</p> : null}
          {product.price !== undefined ? <p className="text-xl">{formatPrice(product.price)}</p> : null}
          {product.description ? <p className="whitespace-pre-line leading-relaxed text-muted-foreground">{product.description}</p> : null}
          {product.specs && product.specs.length > 0 ? (
            <dl className="divide-y border-y text-sm">
              {product.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-6 py-3">
                  <dt className="text-muted-foreground">{s.label}</dt>
                  <dd className="text-right">{s.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          <div className="flex flex-wrap gap-3 pt-2">
            <WhatsAppButton size="lg" message={message} label="Enquire on WhatsApp" />
            <Button asChild size="lg" variant="outline"><Link href="/contact">Contact us</Link></Button>
          </div>
          <p className="text-xs text-muted-foreground">Availability is confirmed by the store when you enquire.</p>
        </div>
      </div>
    </Container>
  );
}
