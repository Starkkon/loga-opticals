import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return <PagePlaceholder title="Contact" description="Get in touch with the store." />;
}
