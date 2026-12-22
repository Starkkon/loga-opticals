import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata: Metadata = { title: "Category" };

export default function Page() {
  return <PagePlaceholder title="Category" description="Browse by category." />;
}
