"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitEnquiry } from "@/features/enquiries/actions";
import type { FormState } from "@/lib/form";
import { Field, FormAlert, Honeypot, SubmitButton, SuccessPanel } from "./form-parts";

const initial: FormState = { status: "idle" };

export function ContactForm() {
  const [state, action] = useActionState(submitEnquiry, initial);

  if (state.status === "success") {
    return <SuccessPanel title="Message sent">Thank you for getting in touch. We will reply to you as soon as we can.</SuccessPanel>;
  }
  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};
  const v = state.status === "error" ? state.values ?? {} : {};

  return (
    <form action={action} className="relative flex flex-col gap-6">
      {state.status === "error" ? <FormAlert message={state.message} /> : null}
      <Field id="fullName" label="Full name" error={errors.fullName?.[0]}>
        <Input id="fullName" name="fullName" required autoComplete="name" defaultValue={v.fullName} aria-invalid={Boolean(errors.fullName)} />
      </Field>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="phone" label="Phone number" error={errors.phone?.[0]}>
          <Input id="phone" name="phone" type="tel" required autoComplete="tel" defaultValue={v.phone} aria-invalid={Boolean(errors.phone)} />
        </Field>
        <Field id="email" label="Email" optional error={errors.email?.[0]}>
          <Input id="email" name="email" type="email" autoComplete="email" defaultValue={v.email} aria-invalid={Boolean(errors.email)} />
        </Field>
      </div>
      <Field id="message" label="Message" error={errors.message?.[0]}>
        <Textarea id="message" name="message" required minLength={5} maxLength={2000} defaultValue={v.message} aria-invalid={Boolean(errors.message)} />
      </Field>
      <Honeypot />
      <div><SubmitButton>Send message</SubmitButton></div>
    </form>
  );
}
