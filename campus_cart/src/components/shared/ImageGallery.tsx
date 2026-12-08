"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { DEFAULT_BLUR_DATA_URL } from "@/lib/images";
import { cn } from "@/lib/utils";

interface ImageGalleryProps {
  images: Array<{ url: string; width?: number; height?: number; publicId?: string }>;
  title: string;
  className?: string;
}

export function ImageGallery({ images, title, className }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState(0);

  const validImages = images && images.length > 0 ? images : [{ url: "/placeholder.png" }];
  const safeIndex = Math.min(selectedIndex, validImages.length - 1);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === 0 ? validImages.length - 1 : prev - 1));
  }, [validImages.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === validImages.length - 1 ? 0 : prev + 1));
  }, [validImages.length]);

  // Touch Swipe handlers with real-time drag offset
  const handleTouchStart = (e: React.TouchEvent) => {
    if (validImages.length <= 1) return;
    setTouchStartX(e.touches[0].clientX);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX === null || validImages.length <= 1) return;
    const currentX = e.touches[0].clientX;
    setDragOffset(currentX - touchStartX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (diff > 50) {
      handleNext();
    } else if (diff < -50) {
      handlePrev();
    }
    setTouchStartX(null);
    setDragOffset(0);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "Escape") {
        setIsLightboxOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, handlePrev, handleNext]);

  const isDragging = touchStartX !== null && dragOffset !== 0;

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {/* Main Image Carousel Display */}
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onKeyDown={(e) => {
          if (validImages.length <= 1) return;
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            handlePrev();
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            handleNext();
          }
        }}
        tabIndex={validImages.length > 1 ? 0 : undefined}
        aria-roledescription="carousel"
        aria-label={`${title} image gallery`}
        className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border/60 bg-muted/30 group select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {/* Sliding Carousel Track */}
        <div
          data-testid="gallery-track"
          className={cn(
            "flex h-full w-full will-change-transform",
            isDragging
              ? "transition-none"
              : "transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
          )}
          style={{
            transform: `translate3d(calc(-${safeIndex * 100}% + ${dragOffset}px), 0, 0)`,
          }}
        >
          {validImages.map((img, idx) => (
            <div
              key={`${img.url}-${idx}`}
              className="relative h-full w-full shrink-0 overflow-hidden"
            >
              <Image
                src={img.url}
                alt={`${title} - view ${idx + 1}`}
                fill
                priority={idx === 0}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 800px"
                placeholder="blur"
                blurDataURL={DEFAULT_BLUR_DATA_URL}
                className="object-cover transition-transform duration-300 group-hover:scale-[1.02] pointer-events-none"
              />
            </div>
          ))}
        </div>

        {/* Expand / Lightbox Trigger */}
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-xl bg-background/80 backdrop-blur-md text-foreground shadow-sm transition hover:bg-background hover:scale-105 z-10"
          aria-label="View full image"
        >
          <Maximize2 className="h-4 w-4" />
        </button>

        {/* Navigation arrows & indicator (if > 1 image) */}
        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background/85 backdrop-blur-md text-foreground shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-background z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-background/85 backdrop-blur-md text-foreground shadow-sm opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-background z-10"
              aria-label="Next image"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {/* Indicator pill */}
            <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-md text-[11px] font-medium text-foreground z-10">
              {safeIndex + 1} / {validImages.length}
            </div>
          </>
        )}
      </div>

      {/* Thumbnail Strip */}
      {validImages.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 no-scrollbar">
          {validImages.map((img, idx) => (
            <button
              key={`${img.url}-thumb-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View photo ${idx + 1}`}
              aria-current={safeIndex === idx ? "true" : undefined}
              className={cn(
                "relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                safeIndex === idx
                  ? "border-primary ring-2 ring-primary/20 scale-[1.02]"
                  : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <Image
                src={img.url}
                alt={`Thumbnail ${idx + 1}`}
                fill
                sizes="80px"
                placeholder="blur"
                blurDataURL={DEFAULT_BLUR_DATA_URL}
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Dialog */}
      <Dialog open={isLightboxOpen} onOpenChange={setIsLightboxOpen}>
        <DialogContent
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="max-w-4xl p-0 overflow-hidden bg-black/95 border-none text-white sm:rounded-2xl"
        >
          <DialogTitle className="sr-only">{title} preview</DialogTitle>
          <div className="relative flex items-center justify-center min-h-[50vh] max-h-[85vh] w-full p-4 select-none">
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-4 right-4 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-[70vh] w-full overflow-hidden">
              <div
                data-testid="lightbox-track"
                className={cn(
                  "flex h-full w-full will-change-transform",
                  isDragging
                    ? "transition-none"
                    : "transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)]"
                )}
                style={{
                  transform: `translate3d(calc(-${safeIndex * 100}% + ${dragOffset}px), 0, 0)`,
                }}
              >
                {validImages.map((img, idx) => (
                  <div
                    key={`${img.url}-lightbox-${idx}`}
                    className="relative h-full w-full shrink-0"
                  >
                    <Image
                      src={img.url}
                      alt={`${title} - fullscreen view ${idx + 1}`}
                      fill
                      className="object-contain pointer-events-none"
                      priority={idx === 0}
                    />
                  </div>
                ))}
              </div>
            </div>

            {validImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition z-20"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/25 text-white transition z-20"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 text-xs font-medium text-white/90 z-20">
                  {safeIndex + 1} of {validImages.length}
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}