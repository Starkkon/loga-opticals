export const siteConfig = {
  name: "Loga Optical",
  tagline: "Eyewear and eye care in Tirunelveli, Tamil Nadu",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  // Temporary constants; categories move to the database later. `home` controls the homepage grid.
  categories: [
    { label: "Prescription glasses", slug: "prescription-glasses", home: true },
    { label: "Sunglasses", slug: "sunglasses", home: true },
    { label: "Contact lenses", slug: "contact-lenses", home: true },
    { label: "Kids' eyewear", slug: "kids-eyewear", home: true },
    { label: "Computer glasses", slug: "computer-glasses", home: true },
    { label: "Designer & branded frames", slug: "designer-frames", home: false },
    { label: "Lens accessories", slug: "lens-accessories", home: true },
  ],
  services: [
    { value: "eye_testing", name: "Eye testing", description: "Have your eyesight checked in store." },
    { value: "prescription_consultation", name: "Prescription consultation", description: "Talk through your prescription and the lenses that suit it." },
    { value: "frame_fitting_repair", name: "Frame fitting and repair", description: "Adjustments and repairs so your frames sit comfortably." },
    { value: "free_eye_checkup", name: "Free eye checkup", description: "Request a free eye checkup at the store." },
  ],
} as const;

export const categoryHref = (slug: string) => `/products?category=${slug}`;

export function getCategoryLabel(slug: string): string {
  return siteConfig.categories.find((c) => c.slug === slug)?.label ?? slug;
}
