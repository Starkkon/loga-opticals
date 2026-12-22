"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { ImageSlot } from "@/components/shared/image-slot";
import type { ImageAsset } from "@/config/images";

const ROTATION_INTERVAL = 5000;

export function HeroCarousel({ slides }: { slides: ImageAsset[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsPlaying(!prefersReducedMotion && slides.length > 1);
  }, [slides.length]);

  useEffect(() => {
    if (!isPlaying || slides.length < 2) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, ROTATION_INTERVAL);

    return () => window.clearInterval(timer);
  }, [isPlaying, slides.length]);

  if (slides.length === 0) return null;
  const activeSlide = slides[activeIndex];
  if (!activeSlide) return null;

  const selectSlide = (index: number) => {
    setActiveIndex(index);
    setIsPlaying(false);
  };

  const arrowClass =
    "rounded-full bg-background/90 p-2 text-foreground shadow-sm transition hover:bg-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

  return (
    <div
      className="group relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none"
      role="region"
      aria-label="Featured eyewear images"
      aria-roledescription="carousel"
    >
      <ImageSlot
        key={activeSlide.src ?? activeIndex}
        asset={activeSlide}
        aspect="h-full w-full"
        priority={activeIndex === 0}
        sizes="(min-width: 1024px) 540px, 100vw"
      />

      {slides.length > 1 && (
        <>
          {/* Previous / next arrows: vertically centred on the sides */}
          <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
            <button
              type="button"
              onClick={() => selectSlide((activeIndex - 1 + slides.length) % slides.length)}
              className={arrowClass}
              aria-label="Previous image"
            >
              <ChevronLeft aria-hidden="true" size={20} />
            </button>
            <button
              type="button"
              onClick={() => selectSlide((activeIndex + 1) % slides.length)}
              className={arrowClass}
              aria-label="Next image"
            >
              <ChevronRight aria-hidden="true" size={20} />
            </button>
          </div>

          {/* Play/pause + dots pill: pinned to the bottom of the image */}
          <div className="absolute inset-x-0 bottom-4 flex justify-center">
            <div className="flex items-center gap-2 rounded-full bg-background/90 px-3 py-2 shadow-sm">
              <button
                type="button"
                onClick={() => setIsPlaying((playing) => !playing)}
                className="text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                aria-label={isPlaying ? "Pause image rotation" : "Play image rotation"}
              >
                {isPlaying ? <Pause aria-hidden="true" size={16} /> : <Play aria-hidden="true" size={16} />}
              </button>
              {slides.map((slide, index) => (
                <button
                  key={slide.src ?? index}
                  type="button"
                  onClick={() => selectSlide(index)}
                  className={`h-2 w-2 rounded-full transition-colors ${index === activeIndex ? "bg-primary" : "bg-foreground/30"}`}
                  aria-label={`Show image ${index + 1} of ${slides.length}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}