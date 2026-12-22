import Image from "next/image";
import type { ImageAsset } from "@/config/images";
import { cn } from "@/lib/utils";

export function GlassesIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true" className={className}>
      <rect x="12" y="18" width="70" height="46" rx="22" />
      <rect x="118" y="18" width="70" height="46" rx="22" />
      <path d="M82 36c10-8 26-8 36 0" />
      <path d="M12 30 3 24M188 30l9-6" />
    </svg>
  );
}

type ImageSlotProps = {
  asset: ImageAsset;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/** Renders a configured image, or a neutral illustration when no image is set (never a broken link). */
export function ImageSlot({ asset, aspect = "aspect-[4/5]", sizes = "100vw", priority = false, className }: ImageSlotProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-secondary/50", aspect, className)}>
      {asset.src ? (
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div role="img" aria-label={asset.alt} className="flex h-full w-full items-center justify-center text-primary/50">
          <GlassesIllustration className="w-1/2 max-w-[220px]" />
        </div>
      )}
    </div>
  );
}
