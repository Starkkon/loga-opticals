import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";

export function AppointmentCta() {
  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <div className="rounded-lg bg-primary px-6 py-12 text-primary-foreground sm:px-12 sm:py-16">
          <div className="max-w-xl">
            <h2 className="text-4xl font-medium leading-tight sm:text-5xl">Book your eye test</h2>
            <p className="mt-4 text-base leading-relaxed text-primary-foreground/85">
              Send us a request with your preferred date and our team will get back to you to confirm.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="secondary"><Link href="/appointment">Request an appointment</Link></Button>
              <WhatsAppButton
                size="lg"
                variant="outline"
                message="Hello Loga Optical, I would like to book an eye test."
                label="Ask on WhatsApp"
                className="border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
