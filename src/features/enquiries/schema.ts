import { z } from "zod";
import { phoneSchema } from "@/features/appointments/schema";

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your name").max(100, "Name is too long"),
  phone: phoneSchema,
  email: z.string().trim().max(200).email("Enter a valid email").optional().or(z.literal("")),
  message: z.string().trim().min(5, "Please write a short message").max(2000, "Message is too long"),
});
