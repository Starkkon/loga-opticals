"use server";

import { formDataToStrings, GENERIC_ERROR, NOT_CONFIGURED_MESSAGE, type FormState } from "@/lib/form";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";
import { appointmentSchema } from "./schema";

export async function submitAppointment(_prev: FormState, formData: FormData): Promise<FormState> {
  const values = formDataToStrings(formData);
  if (values.website) return { status: "success" }; // honeypot: silently ignore bots

  const parsed = appointmentSchema.safeParse(values);
  if (!parsed.success) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors, values };
  }
  if (!isSupabaseConfigured()) return { status: "error", message: NOT_CONFIGURED_MESSAGE, values };

  try {
    const d = parsed.data;
    const supabase = await createClient();
    const { error } = await supabase.from("appointments").insert({
      full_name: d.fullName,
      phone: d.phone,
      service: d.service,
      preferred_date: d.preferredDate,
      preferred_time_window: d.preferredTime,
      message: d.message || null,
    });
    if (error) return { status: "error", message: GENERIC_ERROR, values };
  } catch {
    return { status: "error", message: GENERIC_ERROR, values };
  }
  return { status: "success" };
}
