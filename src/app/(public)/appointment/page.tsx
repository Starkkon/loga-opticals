import type { Metadata } from "next";
import { Info } from "lucide-react";
import { AppointmentForm } from "@/components/forms/appointment-form";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { serviceValues } from "@/features/appointments/schema";
import { todayInIST } from "@/lib/format";

export const metadata: Metadata = { title: "Request an appointment" };
export const dynamic = "force-dynamic"; // minimum date must reflect today

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function AppointmentPage({ searchParams }: Props) {
  const raw = (await searchParams).service;
  const requested = Array.isArray(raw) ? raw[0] : raw;
  const defaultService = serviceValues.find((s) => s === requested);

  return (
    <Container className="py-12 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <SectionHeading as="h1" eyebrow="Appointment" title="Request an appointment" description="Tell us what you need and when suits you." />
          <div className="flex gap-3 rounded-md border bg-muted/60 p-4 text-sm leading-relaxed">
            <Info className="mt-0.5 size-4 shrink-0 text-primary" />
            <p>Your request is not a confirmed booking. The store will contact you to confirm a date and time.</p>
          </div>
        </div>
        <div className="lg:col-span-3">
          <AppointmentForm defaultService={defaultService} minDate={todayInIST()} />
        </div>
      </div>
    </Container>
  );
}
