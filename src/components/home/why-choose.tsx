import { Eye, Glasses, MapPin, Wrench } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

const reasons = [
  { icon: Eye, title: "Eye care in store", text: "Eye testing and prescription consultation, so your eyes and your glasses are looked after in one visit." },
  { icon: Glasses, title: "A considered range", text: "Prescription, sun, computer and kids' eyewear, contact lenses and designer frames in one place." },
  { icon: Wrench, title: "Fitting and repair", text: "Frames adjusted to sit comfortably, and repairs when something goes wrong." },
  { icon: MapPin, title: "Local to Tirunelveli", text: "Visit the store, or send a WhatsApp enquiry before you come." },
];

export function WhyChoose() {
  return (
    <section className="border-y bg-muted/50 py-16 sm:py-24">
      <Container>
        <SectionHeading eyebrow="Why Loga Optical" title="Care in every detail" />
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-3">
              <Icon className="size-6 text-primary" strokeWidth={1.5} />
              <h3 className="font-serif text-xl">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
