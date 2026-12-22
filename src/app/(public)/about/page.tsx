import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata: Metadata = { title: "About" };

export default function Page() {
  return <PagePlaceholder title="About" description="About Loga Optical." />;
}
