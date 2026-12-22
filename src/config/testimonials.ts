export type Testimonial = { quote: string; name: string; detail?: string };

/** Add only genuine customer reviews (with permission). The section stays hidden while empty. */
export const testimonials: Testimonial[] = [];
