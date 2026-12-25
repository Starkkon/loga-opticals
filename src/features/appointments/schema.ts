import { z } from "zod";
import { todayInIST } from "@/lib/format";

export const serviceValues = ["eye_testing", "prescription_consultation", "frame_fitting_repair", "free_eye_checkup", "other"] as const;
export const timeValues = ["morning", "afternoon", "evening", "any"] as const;

export const serviceOptions: { value: (typeof serviceValues)[number]; label: string }[] = [
  { value: "eye_testing", label: "Eye testing" },
  { value: "prescription_consultation", label: "Prescription consultation" },
  { value: "frame_fitting_repair", label: "Frame fitting and repair" },
  { value: "free_eye_checkup", label: "Free eye checkup" },
  { value: "other", label: "Something else" },
];
export const timeOptions: { value: (typeof timeValues)[number]; label: string }[] = [
  { value: "morning", label: "Morning" },
  { value: "afternoon", label: "Afternoon" },
  { value: "evening", label: "Evening" },
  { value: "any", label: "No preference" },
];

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[\d\s-]{8,20}$/, "Enter a valid phone number")
  .refine((v) => {
    const digits = v.replace(/\D/g, "").length;
    return digits >= 8 && digits <= 15;
  }, "Enter a valid phone number");

export const appointmentSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your name").max(100, "Name is too long"),
  phone: phoneSchema,
  service: z.enum(serviceValues, { errorMap: () => ({ message: "Choose a service" }) }),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date")
    .refine((d) => d >= todayInIST(), "Choose today or a later date"),
  preferredTime: z.enum(timeValues, { errorMap: () => ({ message: "Choose a time" }) }),
  message: z.string().trim().max(1000, "Message is too long").optional(),
});
