"use client";

import { useState } from "react";
import { ImageSlot } from "@/components/shared/image-slot";
import type { ImageAsset } from "@/config/images";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, name }: { images: ImageAsset[]; name: string }) {
  const slides: ImageAsset[] = images.length > 0 ? images : [{ src: null, alt: name }];
  const [index, setIndex] = useState(0);
  const active = slides[index] ?? { src: null, alt: name };

  return (
    <div className="flex flex-col gap-3">
      <ImageSlot key={active.src ?? index} asset={active} aspect="aspect-square" priority sizes="(min-width: 1024px) 540px, 100vw" />
      {slides.length > 1 ? (
        <ul className="grid grid-cols-4 gap-3">
          {slides.map((s, i) => (
            <li key={s.src ?? i}>
              <button type="button" onClick={() => setIndex(i)} aria-label={`Show image ${i + 1} of ${slides.length}`} aria-current={i === index}
                className={cn("block w-full rounded-lg ring-offset-2 ring-offset-background transition", i === index ? "ring-2 ring-primary" : "opacity-70 hover:opacity-100")}>
                <ImageSlot asset={s} aspect="aspect-square" sizes="120px" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
