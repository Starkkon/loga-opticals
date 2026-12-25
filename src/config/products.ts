import type { Product } from "@/features/products/types";

/**
 * Interim product list until admin product management and the database are built.
 * Add only real products. Example entry (copy and edit):
 *
 * {
 *   id: "1", slug: "example-frame", name: "Example Frame", categorySlug: "prescription-glasses",
 *   brand: "Brand", description: "Short description.", price: 2500,
 *   images: [{ src: "/images/products/example-1.jpg", alt: "Example Frame, front view" }],
 *   specs: [{ label: "Material", value: "Acetate" }], featured: true, addedAt: "2026-01-01",
 * }
 */
export const products: Product[] = [];
