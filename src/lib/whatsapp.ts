/** Builds a wa.me link from a digits-only international number. Returns null if no number. */
export function buildWhatsAppUrl(number: string | undefined, message?: string): string | null {
  if (!number) return null;
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${query}`;
}
