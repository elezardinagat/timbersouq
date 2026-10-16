"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

const photos = [
  {
    file: "timber-expo-2026.webp",
    alt: "TimberSouq team speaking with visitors beside the product display",
    caption: "Conversations at the TimberSouq stand",
  },
  {
    file: "timber-expo-1-2026.webp",
    alt: "Wood Expo Dubai signage above the TimberSouq exhibition stand",
    caption: "The exhibition floor at Dubai World Trade Centre",
  },
  {
    file: "timber-expo-2-2026.webp",
    alt: "Visitors viewing TimberSouq's range of timber products at the show",
    caption: "A closer look at the product range",
  },
  {
    file: "timber-expo-3-2026.webp",
    alt: "TimberSouq display featuring boards, beams, and plywood",
    caption: "Timber products on display",
  },
];

export default function ExpoGallery({ basePath }: { basePath: string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.querySelector<HTMLButtonElement>(".expo-lightbox button")?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") {
        setActiveIndex((index) =>
          index === null ? null : (index + 1) % photos.length,
        );
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + photos.length) % photos.length,
        );
      }
      if (event.key === "Tab") {
        const buttons = document.querySelectorAll<HTMLButtonElement>(
          ".expo-lightbox button:not([disabled])",
        );
        const firstButton = buttons[0];
        const lastButton = buttons[buttons.length - 1];

        if (event.shiftKey && document.activeElement === firstButton) {
          event.preventDefault();
          lastButton.focus();
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault();
          firstButton.focus();
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {photos.map((photo, index) => (
          <button
            key={photo.file}
            type="button"
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setActiveIndex(index);
            }}
            className="expo-gallery-card group text-left"
            style={{ animationDelay: `${index * 90}ms` }}
            aria-label={`Open photo ${index + 1}: ${photo.caption}`}
          >
            <span className="expo-gallery-image relative block aspect-[4/3] overflow-hidden bg-gray-200">
              <Image
                src={`${basePath}/images/timbersouq-expo-2026/${photo.file}`}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/15" />
              <span className="absolute bottom-3 right-3 rounded-sm bg-black/60 px-2 py-1 text-xs font-medium text-white">
                0{index + 1} / 04
              </span>
            </span>
            <span className="mt-3 block text-sm font-medium leading-snug text-gray-700 transition-colors group-hover:text-timber-green">
              {photo.caption}
            </span>
          </button>
        ))}
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          className="expo-lightbox fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Wood Expo Dubai 2026 photo viewer"
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            aria-label="Close photo viewer"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveIndex((activeIndex - 1 + photos.length) % photos.length)
            }
            className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
            aria-label="Previous photo"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <figure className="w-full max-w-6xl">
            <div className="relative mx-auto h-[70vh] max-h-[760px] w-full">
              <Image
                src={`${basePath}/images/timbersouq-expo-2026/${activePhoto.file}`}
                alt={activePhoto.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
            <figcaption className="mt-4 text-center text-sm text-white/80">
              <span className="mr-3 text-white/50">
                {String(activeIndex + 1).padStart(2, "0")} / 04
              </span>
              {activePhoto.caption}
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={() => setActiveIndex((activeIndex + 1) % photos.length)}
            className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
            aria-label="Next photo"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </>
  );
}
