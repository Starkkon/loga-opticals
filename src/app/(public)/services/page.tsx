import type { Metadata } from "next";
import Link from "next/link";
import { AppointmentCta } from "@/components/home/appointment-cta";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Services", description: "Eye testing, prescription consultation, frame fitting and repair." };

export default function ServicesPage() {
  return (
    <>
      <Container className="py-12 sm:py-20">
        <SectionHeading as="h1" eyebrow="Services" title="Eye care services" description="Request any of these services and the store will get back to you to confirm." />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {siteConfig.services.map((s, i) => (
            <li key={s.value} className="flex flex-col items-start gap-4 rounded-lg border bg-card p-6 sm:p-8">
              <span className="text-xs tracking-[0.18em] text-primary">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="font-serif text-3xl">{s.name}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              <Button asChild variant="outline" className="mt-auto"><Link href={`/appointment?service=${s.value}`}>Request this service</Link></Button>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-2xl text-sm text-muted-foreground">
          Service availability, timing and any charges are confirmed by the store. If you have a concern about your eyes, please consult a qualified eye care professional.
        </p>
      </Container>
      <AppointmentCta />
    </>
  );
}
