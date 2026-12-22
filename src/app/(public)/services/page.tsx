import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/shared/page-placeholder";

export const metadata: Metadata = { title: "Services" };

export default function Page() {
  return <PagePlaceholder title="Services" description="Eye testing, consultation, fitting and repair." />;
}
