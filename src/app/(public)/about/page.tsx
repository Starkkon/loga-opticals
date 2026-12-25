import type { Metadata } from "next";
import { AppointmentCta } from "@/components/home/appointment-cta";
import { WhyChoose } from "@/components/home/why-choose";
import { Container } from "@/components/shared/container";
import { ImageSlot } from "@/components/shared/image-slot";
import { SectionHeading } from "@/components/shared/section-heading";
import { images } from "@/config/images";

export const metadata: Metadata = { title: "About", description: "About Loga Optical, an optical store in Tirunelveli." };

const principles = [
  { title: "Comfort and fit", text: "Glasses are worn all day, so a good fit matters as much as the frame itself." },
  { title: "Style that suits you", text: "A wide choice of frames, from everyday to designer, to find a look that feels like yours." },
  { title: "Clear information", text: "Ask us about frames, lenses and services before you decide." },
];
const steps = [
  { title: "Tell us what you need", text: "Visit the store, or send a WhatsApp enquiry before you come." },
  { title: "Eye test and consultation", text: "Request an eye test or talk through your prescription with us." },
  { title: "Choose and fit", text: "Pick your frames and have them fitted so they sit comfortably." },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b">
        <Container className="grid items-center gap-10 py-12 sm:py-20 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionHeading as="h1" eyebrow="About" title="About Loga Optical" />
            <p className="max-w-lg leading-relaxed text-muted-foreground">
              Loga Optical is an optical store in Tirunelveli, Tamil Nadu. We offer prescription glasses, sunglasses, contact lenses, kids&rsquo; eyewear,
              computer glasses, designer frames and lens accessories, along with eye testing and frame fitting and repair.
            </p>
          </div>
          <div className="group"><ImageSlot asset={images.about} aspect="aspect-[4/5]" priority sizes="(min-width: 1024px) 540px, 100vw" className="mx-auto max-w-md lg:max-w-none" /></div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Our approach" title="What we care about" />
          <ul className="mt-12 grid gap-10 md:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} className="border-t pt-5">
                <h3 className="font-serif text-2xl">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-t py-16 sm:py-24">
        <Container className="grid gap-12 lg:grid-cols-3">
          <SectionHeading eyebrow="Your visit" title="The customer experience" />
          <ol className="grid gap-8 lg:col-span-2 sm:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="text-xs tracking-[0.18em] text-primary">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-serif text-xl">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <WhyChoose />
      <div className="pt-16 sm:pt-24"><AppointmentCta /></div>
    </>
  );
}
