"use client";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { EmptyState } from "@/components/shared/empty-state";

export default function ProductsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <Container className="py-20">
      <EmptyState title="Something went wrong" description="We could not load the products. Please try again.">
        <Button onClick={reset}>Try again</Button>
      </EmptyState>
    </Container>
  );
}
