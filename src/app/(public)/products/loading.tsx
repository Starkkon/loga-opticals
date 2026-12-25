import { Container } from "@/components/shared/container";

export default function Loading() {
  return (
    <Container className="py-12 sm:py-20" aria-busy="true">
      <div className="h-12 w-72 animate-pulse rounded bg-muted" />
      <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <li key={i} className="flex flex-col gap-3">
            <div className="aspect-square animate-pulse rounded-lg bg-muted" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
          </li>
        ))}
      </ul>
    </Container>
  );
}
