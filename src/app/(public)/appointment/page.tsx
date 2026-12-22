import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata: Metadata = { title: "Request an appointment" };

export default function Page() {
  return <PagePlaceholder title="Request an appointment" description="Send us a request; we will confirm with you." />;
}
