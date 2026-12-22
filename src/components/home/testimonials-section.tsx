import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { testimonials } from "@/config/testimonials";

/** Hidden until genuine reviews are added in src/config/testimonials.ts. */
export function TestimonialsSection() {
  if (testimonials.length === 0) return null;
  return (
    <section className="border-t bg-muted/50 py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Customers" title="In their words" />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <li key={t.name}>
              <figure className="flex h-full flex-col gap-4 rounded-lg border bg-card p-6">
                <blockquote className="font-serif text-xl leading-snug">{t.quote}</blockquote>
                <figcaption className="mt-auto text-sm text-muted-foreground">
                  {t.name}{t.detail ? `, ${t.detail}` : ""}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
