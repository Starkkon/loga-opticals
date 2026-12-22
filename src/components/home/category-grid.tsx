import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { ImageSlot } from "@/components/shared/image-slot";
import { SectionHeading } from "@/components/shared/section-heading";
import { getCategoryImage } from "@/config/images";
import { categoryHref, siteConfig } from "@/config/site";

export function CategoryGrid() {
  const categories = siteConfig.categories.filter((c) => c.home);
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Shop by category" title="Find your frame" />
          <Link href="/products" className="text-sm underline-offset-4 hover:underline">View all products</Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={categoryHref(c.slug)} className="group block">
                <ImageSlot asset={getCategoryImage(c.slug, c.label)} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 360px, 50vw" />
                <div className="mt-3 flex items-center justify-between gap-2">
                  <span className="font-serif text-xl">{c.label}</span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
