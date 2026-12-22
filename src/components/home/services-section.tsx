import Link from "next/link";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-3">
        <div className="flex flex-col items-start gap-6">
          <SectionHeading eyebrow="Eye care" title="Our services" />
          <Link href="/services" className="text-sm underline-offset-4 hover:underline">All services</Link>
        </div>
        <ol className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-2">
          {siteConfig.services.map((s, i) => (
            <li key={s.name} className="border-t pt-5">
              <span className="text-xs tracking-[0.18em] text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 font-serif text-2xl">{s.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
