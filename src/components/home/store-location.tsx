import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { getStoreInfo } from "@/lib/store";

export function StoreLocation() {
  const s = getStoreInfo();
  const rows = [
    s.address && { icon: MapPin, label: s.address, href: undefined },
    s.phone && { icon: Phone, label: s.phone, href: `tel:${s.phone.replace(/\s+/g, "")}` },
    s.email && { icon: Mail, label: s.email, href: `mailto:${s.email}` },
    s.hours && { icon: Clock, label: s.hours, href: undefined },
  ].filter((r): r is { icon: typeof MapPin; label: string; href: string | undefined } => Boolean(r));

  return (
    <section id="visit" className="border-t py-16 sm:py-24">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <SectionHeading eyebrow="Visit" title="Visit us in Tirunelveli" description="Come in for an eye test, a frame fitting or a look at the collection." />
        <div className="flex flex-col gap-6">
          {rows.length > 0 ? (
            <ul className="flex flex-col gap-4">
              {rows.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-start gap-3 text-sm">
                  <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                  {href ? <a href={href} className="underline-offset-4 hover:underline">{label}</a> : <span>{label}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">Get in touch for directions and store details.</p>
          )}
          <div className="flex flex-wrap gap-3">
            {s.mapsUrl ? (
              <Button asChild><a href={s.mapsUrl} target="_blank" rel="noopener noreferrer">Get directions</a></Button>
            ) : null}
            <Button asChild variant="outline"><Link href="/contact">Contact us</Link></Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
