"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitAppointment } from "@/features/appointments/actions";
import { serviceOptions, timeOptions } from "@/features/appointments/schema";
import type { FormState } from "@/lib/form";
import { Field, FormAlert, Honeypot, SubmitButton, SuccessPanel } from "./form-parts";

const initial: FormState = { status: "idle" };

export function AppointmentForm({ defaultService, minDate }: { defaultService?: string; minDate: string }) {
  const [state, action] = useActionState(submitAppointment, initial);

  if (state.status === "success") {
    return (
      <SuccessPanel title="Request received">
        Thank you. This is a request, not a confirmed booking. The store will contact you to confirm your date and time.
      </SuccessPanel>
    );
  }
  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const v = state.status === "error" ? state.values ?? {} : {};

  return (
    <form action={action} className="relative flex flex-col gap-6">
      {state.status === "error" ? <FormAlert message={state.message} /> : null}
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="fullName" label="Full name" error={errors.fullName?.[0]}>
          <Input id="fullName" name="fullName" required autoComplete="name" defaultValue={v.fullName} aria-invalid={Boolean(errors.fullName)} />
        </Field>
        <Field id="phone" label="Phone number" error={errors.phone?.[0]}>
          <Input id="phone" name="phone" type="tel" required autoComplete="tel" defaultValue={v.phone} aria-invalid={Boolean(errors.phone)} />
        </Field>
      </div>
      <Field id="service" label="Preferred service" error={errors.service?.[0]}>
        <Select id="service" name="service" required defaultValue={v.service ?? defaultService ?? ""} aria-invalid={Boolean(errors.service)}>
          <option value="" disabled>Choose a service</option>
          {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </Select>
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="preferredDate" label="Preferred date" error={errors.preferredDate?.[0]}>
          <Input id="preferredDate" name="preferredDate" type="date" required min={minDate} defaultValue={v.preferredDate} aria-invalid={Boolean(errors.preferredDate)} />
        </Field>
        <Field id="preferredTime" label="Preferred time" error={errors.preferredTime?.[0]}>
          <Select id="preferredTime" name="preferredTime" required defaultValue={v.preferredTime ?? ""} aria-invalid={Boolean(errors.preferredTime)}>
            <option value="" disabled>Choose a time</option>
            {timeOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </Select>
        </Field>
      </div>
      <Field id="message" label="Message" optional error={errors.message?.[0]}>
        <Textarea id="message" name="message" maxLength={1000} defaultValue={v.message} aria-invalid={Boolean(errors.message)} />
      </Field>
      <Honeypot />
      <div><SubmitButton pendingLabel="Sending request...">Send request</SubmitButton></div>
    </form>
  );
}
