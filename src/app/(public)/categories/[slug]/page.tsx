import { redirect } from "next/navigation";
import { categoryHref } from "@/config/site";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  redirect(categoryHref((await params).slug));
}
