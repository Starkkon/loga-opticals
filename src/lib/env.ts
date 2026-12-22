import { z } from "zod";

// Treat empty strings (e.g. "KEY=" in .env) as undefined.
const optional = <T extends z.ZodTypeAny>(schema: T) =>
  z.preprocess((v) => (v === "" ? undefined : v), schema.optional());

const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.preprocess(
    (v) => (v === "" || v === undefined ? "http://localhost:3000" : v),
    z.string().url(),
  ),
  NEXT_PUBLIC_SUPABASE_URL: optional(z.string().url()),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optional(z.string().min(1)),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: optional(z.string().min(1)),
  // Store details. Interim source until store settings move to the database (admin-managed).
  NEXT_PUBLIC_WHATSAPP_NUMBER: optional(z.string().regex(/^\d{8,15}$/, "Digits only, include country code")),
  NEXT_PUBLIC_STORE_PHONE: optional(z.string().min(1)),
  NEXT_PUBLIC_STORE_EMAIL: optional(z.string().email()),
  NEXT_PUBLIC_STORE_ADDRESS: optional(z.string().min(1)),
  NEXT_PUBLIC_STORE_HOURS: optional(z.string().min(1)),
  NEXT_PUBLIC_GOOGLE_MAPS_URL: optional(z.string().url()),
});

// NEXT_PUBLIC_* must be referenced statically so Next.js can inline them.
export const env = publicSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
  NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  NEXT_PUBLIC_STORE_PHONE: process.env.NEXT_PUBLIC_STORE_PHONE,
  NEXT_PUBLIC_STORE_EMAIL: process.env.NEXT_PUBLIC_STORE_EMAIL,
  NEXT_PUBLIC_STORE_ADDRESS: process.env.NEXT_PUBLIC_STORE_ADDRESS,
  NEXT_PUBLIC_STORE_HOURS: process.env.NEXT_PUBLIC_STORE_HOURS,
  NEXT_PUBLIC_GOOGLE_MAPS_URL: process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL,
});
