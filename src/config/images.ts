/**
 * Central image configuration. To use real photography, copy files into /public/images
 * and set `src` (e.g. "/images/hero.jpg"). While `src` is null a neutral illustration is shown.
 */
export type ImageAsset = { src: string | null; alt: string };

export const images = {
  hero: [
    { src: "/images/hero_2.jpg", alt: "Eyewear frames from Loga Optical" },
    { src: "/images/hero_1.jpg", alt: "Eyewear collection at Loga Optical" },
  ] satisfies ImageAsset[],
  about: { src: null, alt: "Inside Loga Optical" } satisfies ImageAsset,
};

const categoryImages: Record<string, ImageAsset> = {
  "prescription-glasses": { src: "/images/prescription_glasses_01.jpg", alt: "Prescription glasses" },
  "sunglasses": { src: "/images/sunglasses_01.jpg", alt: "Sunglasses" },
  "contact-lenses": { src: "/images/contact_lens_01.jpg", alt: "Contact lenses" },
  "kids-eyewear": { src: "/images/kids_eyewear_01.jpg", alt: "Kids' eyewear" },
  "computer-glasses": { src: "/images/computer_glasses_01.jpg", alt: "Computer glasses" },
  "designer-frames": { src: "/images/designer_frames_01.jpg", alt: "Designer and branded frames" },
  "lens-accessories": { src: "/images/lens_accessories_01.jpg", alt: "Lens accessories" },
};

export function getCategoryImage(slug: string, fallbackAlt: string): ImageAsset {
  return categoryImages[slug] ?? { src: null, alt: fallbackAlt };
}
