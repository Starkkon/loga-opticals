import { AppointmentCta } from "@/components/home/appointment-cta";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";
import { ServicesSection } from "@/components/home/services-section";
import { StoreLocation } from "@/components/home/store-location";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WhyChoose } from "@/components/home/why-choose";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      <WhyChoose />
      <ServicesSection />
      <AppointmentCta />
      <TestimonialsSection />
      <StoreLocation />
    </>
  );
}
