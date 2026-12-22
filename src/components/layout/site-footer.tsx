import Link from "next/link";
import { Container } from "@/components/shared/container";
import { categoryHref, siteConfig } from "@/config/site";
import { getStoreInfo } from "@/lib/store";

export function SiteFooter() {
  const store = getStoreInfo();
  return (
    <footer className="mt-auto border-t bg-muted/50">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <p className="font-serif text-2xl font-semibold">{siteConfig.name}</p>
          <p className="text-sm text-muted-foreground">{siteConfig.tagline}</p>
        </div>
        <FooterColumn title="Shop">
          {siteConfig.categories.map((c) => (
            <FooterLink key={c.slug} href={categoryHref(c.slug)}>{c.label}</FooterLink>
          ))}
        </FooterColumn>
        <FooterColumn title="Services">
          {siteConfig.services.map((s) => (
            <li key={s.name} className="text-sm text-muted-foreground">{s.name}</li>
          ))}
        </FooterColumn>
        <FooterColumn title="Visit">
          {store.address ? <li className="text-sm text-muted-foreground">{store.address}</li> : null}
          {store.phone ? <FooterLink href={`tel:${store.phone.replace(/\s+/g, "")}`}>{store.phone}</FooterLink> : null}
          {store.email ? <FooterLink href={`mailto:${store.email}`}>{store.email}</FooterLink> : null}
          {store.hours ? <li className="text-sm text-muted-foreground">{store.hours}</li> : null}
          <FooterLink href="/appointment">Request an appointment</FooterLink>
          <FooterLink href="/contact">Contact us</FooterLink>
        </FooterColumn>
      </Container>
      <div className="border-t">
        <Container className="py-5 text-xs text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-3 font-sans text-xs font-medium uppercase tracking-[0.18em]">{title}</h2>
      <ul className="flex flex-col gap-2">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
        {children}
      </Link>
    </li>
  );
}
