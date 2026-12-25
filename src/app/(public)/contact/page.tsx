import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { getStoreInfo } from "@/lib/store";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const s = getStoreInfo();
  const rows = [
    s.address && { icon: MapPin, label: s.address, href: undefined },
    s.phone && { icon: Phone, label: s.phone, href: `tel:${s.phone.replace(/\s+/g, "")}` },
    s.email && { icon: Mail, label: s.email, href: `mailto:${s.email}` },
    s.hours && { icon: Clock, label: s.hours, href: undefined },
  ].filter((r): r is { icon: typeof MapPin; label: string; href: string | undefined } => Boolean(r));

  return (
    <Container className="py-12 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <SectionHeading as="h1" eyebrow="Contact" title="Get in touch" description="Message us, call, or visit the store." />
          {rows.length > 0 ? (
            <ul className="flex flex-col gap-4">
              {rows.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-start gap-3 text-sm">
                  <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                  {href ? <a href={href} className="underline-offset-4 hover:underline">{label}</a> : <span className="whitespace-pre-line">{label}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Store contact details will be listed here soon. Please use the form or WhatsApp.</p>
          )}
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton />
            {s.mapsUrl ? <Button asChild variant="outline"><a href={s.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions</a></Button> : null}
          </div>
        </div>
        <div className="lg:col-span-3"><ContactForm /></div>
      </div>
    </Container>
  );
}
