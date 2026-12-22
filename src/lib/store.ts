import { env } from "@/lib/env";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export type StoreInfo = {
  whatsappNumber?: string;
  phone?: string;
  email?: string;
  address?: string;
  hours?: string;
  mapsUrl?: string;
};

/** Single source of store contact info. Swapped for the database-backed settings in a later phase. */
export function getStoreInfo(): StoreInfo {
  return {
    whatsappNumber: env.NEXT_PUBLIC_WHATSAPP_NUMBER,
    phone: env.NEXT_PUBLIC_STORE_PHONE,
    email: env.NEXT_PUBLIC_STORE_EMAIL,
    address: env.NEXT_PUBLIC_STORE_ADDRESS,
    hours: env.NEXT_PUBLIC_STORE_HOURS,
    mapsUrl: env.NEXT_PUBLIC_GOOGLE_MAPS_URL,
  };
}

const DEFAULT_MESSAGE = "Hello Loga Optical, I would like to enquire about your eyewear.";

export type WhatsAppCta = { external: true; href: string } | { external: false; href: string };

/** WhatsApp link when a number is configured, otherwise falls back to the contact page. */
export function getWhatsAppCta(message: string = DEFAULT_MESSAGE): WhatsAppCta {
  const href = buildWhatsAppUrl(getStoreInfo().whatsappNumber, message);
  return href ? { external: true, href } : { external: false, href: "/contact" };
}
