import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  as?: "h1" | "h2";
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({ title, eyebrow, description, as: Tag = "h2", align = "left", className }: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-3", align === "center" && "mx-auto items-center text-center", className)}>
      {eyebrow ? <p className="text-xs font-medium uppercase tracking-[0.18em] text-primary">{eyebrow}</p> : null}
      <Tag className="text-4xl font-medium leading-tight sm:text-5xl">{title}</Tag>
      {description ? <p className="text-base leading-relaxed text-muted-foreground">{description}</p> : null}
    </div>
  );
}
