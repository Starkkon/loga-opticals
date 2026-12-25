import Link from "next/link";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { siteConfig } from "@/config/site";
import { productsHref, sortOptions, type ProductFilters } from "@/features/products/filters";
import { cn } from "@/lib/utils";

const chip = "whitespace-nowrap rounded-full border px-4 py-2 text-sm transition-colors";

export function ProductFiltersBar({ filters }: { filters: ProductFilters }) {
  return (
    <div className="flex flex-col gap-6">
      <nav aria-label="Categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <Link href={productsHref({ q: filters.q, sort: filters.sort })} aria-current={!filters.category ? "page" : undefined}
          className={cn(chip, !filters.category ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")}>All</Link>
        {siteConfig.categories.map((c) => (
          <Link key={c.slug} href={productsHref({ category: c.slug, q: filters.q, sort: filters.sort })} aria-current={filters.category === c.slug ? "page" : undefined}
            className={cn(chip, filters.category === c.slug ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")}>{c.label}</Link>
        ))}
      </nav>
      <form action="/products" method="get" className="flex flex-col gap-3 sm:flex-row">
        {filters.category ? <input type="hidden" name="category" value={filters.category} /> : null}
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input name="q" type="search" defaultValue={filters.q} placeholder="Search products" aria-label="Search products" className="pl-9" />
        </div>
        <Select name="sort" defaultValue={filters.sort} aria-label="Sort products" className="sm:w-52">
          {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </Select>
        <Button type="submit" variant="secondary">Apply</Button>
      </form>
    </div>
  );
}
