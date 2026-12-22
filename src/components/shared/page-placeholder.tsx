import { Container } from "./container";
import { SectionHeading } from "./section-heading";

export function PagePlaceholder({ title, description }: { title: string; description?: string }) {
  return (
    <Container className="py-16 sm:py-24">
      <SectionHeading as="h1" eyebrow="Coming soon" title={title} description={description} />
    </Container>
  );
}
