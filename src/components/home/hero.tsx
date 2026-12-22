import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { HeroCarousel } from "@/components/home/hero-carousel";
import { images } from "@/config/images";

export function Hero() {
  return (
    <section className="border-b">
      <Container className="grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">Eyewear and eye care, Tirunelveli</p>
          <h1 className="text-5xl font-medium leading-[1.05] sm:text-6xl lg:text-7xl">
            Clear vision, <span className="text-primary">beautifully</span> framed.
          </h1>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground">
            Prescription glasses, sunglasses and contact lenses, with eye testing and expert fitting in store.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild size="lg"><Link href="/products">Explore Collection</Link></Button>
            <Button asChild size="lg" variant="outline"><Link href="/appointment">Book Eye Test</Link></Button>
          </div>
        </div>
        <HeroCarousel slides={images.hero} />
      </Container>
    </section>
  );
}
