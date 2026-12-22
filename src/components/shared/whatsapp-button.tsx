import type * as React from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppCta } from "@/lib/store";

type WhatsAppButtonProps = Omit<React.ComponentProps<typeof Button>, "asChild" | "children"> & {
  message?: string;
  label?: string;
};

/** WhatsApp enquiry button. Falls back to the contact page if no number is configured. */
export function WhatsAppButton({ message, label = "WhatsApp enquiry", ...props }: WhatsAppButtonProps) {
  const cta = getWhatsAppCta(message);
  return (
    <Button asChild {...props}>
      {cta.external ? (
        <a href={cta.href} target="_blank" rel="noopener noreferrer">
          <MessageCircle />
          {label}
        </a>
      ) : (
        <Link href={cta.href}>Contact us</Link>
      )}
    </Button>
  );
}
