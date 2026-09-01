"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BookOpen, ExternalLink, X } from "lucide-react";

export default function BrochureModalButton() {
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimatingIn, setIsAnimatingIn] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const brochureEmbedUrl = "https://heyzine.com/flip-book/c53c79409c.html";

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const openModal = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    setIsOpen(true);
    requestAnimationFrame(() => {
      setIsAnimatingIn(true);
    });
  };

  const closeModal = () => {
    setIsAnimatingIn(false);
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 550);
  };

  const modal =
    isMounted && isOpen
      ? createPortal(
          <div
            className="fixed inset-0 z-[200]"
            role="dialog"
            aria-modal="true"
            aria-label="Timber Souq brochure"
          >
            <div
              className={`absolute inset-0 bg-black/80 transition-opacity duration-500 ${
                isAnimatingIn ? "opacity-100" : "opacity-0"
              }`}
              onClick={closeModal}
            />

            <div className="relative h-screen w-screen overflow-hidden">
              <div
                className={`relative h-full w-full transform-gpu transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isAnimatingIn ? "brochure-book-open" : "brochure-book-closed"
                }`}
                onClick={(event) => event.stopPropagation()}
              >
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-black/18 to-transparent" />

                <div className="flex h-full flex-col bg-[#f6f3eb]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-timber-dark-brown via-[#5e4630] to-timber-dark-brown px-4 py-3 text-white shadow-lg sm:px-5">
                    <div>
                      <h3 className="font-semibold text-lg">
                        Timber Souq Booklet
                      </h3>
                      <p className="text-sm text-white/80">
                        Immersive flip-book experience in full view
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <a
                        href={brochureEmbedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-md border border-white/30 bg-white/10 px-3 py-2 text-sm font-medium transition hover:bg-white/20"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Open Tab
                      </a>
                      <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-md p-2 transition hover:bg-white/20"
                        aria-label="Close brochure modal"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 min-h-0 bg-[#e6e0d2] p-1 sm:p-3">
                    <div className="h-full w-full overflow-hidden border border-[#c9c2b2] bg-white shadow-2xl sm:rounded-md">
                      <iframe
                        src={brochureEmbedUrl}
                        title="Timber Souq Brochure Booklet"
                        allowFullScreen
                        allow="autoplay; fullscreen; clipboard-write"
                        scrolling="no"
                        className="fp-iframe h-full w-full border border-[lightgray]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className="inline-flex items-center justify-center border-2 border-white/80 bg-white/10 text-white px-8 py-4 rounded-md hover:bg-white hover:text-timber-dark-brown transition-all duration-300 font-semibold text-lg backdrop-blur-sm hover:shadow-xl hover:scale-[1.02]"
      >
        <BookOpen className="mr-2 h-5 w-5" />
        Open Brochure Booklet
      </button>

      {modal}
    </>
  );
}
