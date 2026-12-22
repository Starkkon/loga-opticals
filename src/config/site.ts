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
    { name: "Eye testing", description: "Have your eyesight checked in store." },
    { name: "Prescription consultation", description: "Talk through your prescription and the lenses that suit it." },
    { name: "Frame fitting and repair", description: "Adjustments and repairs so your frames sit comfortably." },
    { name: "Free eye checkup", description: "Request a free eye checkup at the store." },
  ],
} as const;

export const categoryHref = (slug: string) => `/products?category=${slug}`;
