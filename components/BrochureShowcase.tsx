"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const BOOKLET_URL = "https://heyzine.com/flip-book/c53c79409c.html";

export default function BrochureShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({
    transform:
      "perspective(1700px) rotateX(0deg) rotateY(0deg) translateY(0px)",
  });

  useEffect(() => {
    if (!sectionRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.25,
      },
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 5;
    const rotateX = (0.5 - y) * 4;

    setTiltStyle({
      transform: `perspective(1700px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`,
    });
  };

  const resetTilt = () => {
    setTiltStyle({
      transform:
        "perspective(1700px) rotateX(0deg) rotateY(0deg) translateY(0px)",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7f3ea] py-20 px-4 md:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 15% 18%, rgba(46, 92, 62, 0.18), transparent 38%), radial-gradient(circle at 84% 12%, rgba(141, 90, 60, 0.14), transparent 36%), linear-gradient(120deg, rgba(255,255,255,0.75), rgba(246,239,224,0.88))",
        }}
      />
      <div className="pointer-events-none absolute -left-10 top-20 h-52 w-52 rounded-full bg-timber-green/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-14 bottom-10 h-64 w-64 rounded-full bg-timber-brown/15 blur-3xl" />

      <div className="container relative z-10 mx-auto">
        <div
          className={`mb-10 text-center brochure-reveal ${isVisible ? "is-visible" : ""}`}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#c9c2b2] bg-white/80 px-4 py-2 text-sm font-semibold text-timber-dark-brown backdrop-blur">
            <Sparkles className="h-4 w-4 text-timber-green" />
            Interactive Catalog
          </div>
          <h2 className="mt-5 text-3xl font-display font-bold text-timber-dark-brown md:text-5xl">
            Explore Our Brochure Booklet
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-[#4e4a45]">
            Flip through our latest catalog with an immersive page-turn
            experience. Discover product categories, specifications, and
            sourcing options in one place.
          </p>
        </div>

        <div
          className={`brochure-reveal ${isVisible ? "is-visible" : ""}`}
          style={{ transitionDelay: "120ms" }}
        >
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            className="brochure-frame-tilt mx-auto max-w-6xl rounded-2xl border border-[#c9c2b2] bg-white/80 p-3 shadow-[0_30px_90px_rgba(59,43,31,0.22)] backdrop-blur-sm md:p-5"
            style={tiltStyle}
          >
            <div className="rounded-xl border border-[#d7cfbe] bg-white p-2 md:p-3">
              <div className="overflow-hidden rounded-lg border border-[lightgray] bg-white">
                <iframe
                  allowFullScreen
                  allow="autoplay; fullscreen; clipboard-write"
                  scrolling="no"
                  className="fp-iframe h-[420px] w-full md:h-[560px]"
                  src={BOOKLET_URL}
                  title="Timber Souq interactive brochure booklet"
                />
              </div>
            </div>
          </div>
        </div>

        <div
          className={`brochure-reveal mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row ${isVisible ? "is-visible" : ""}`}
          style={{ transitionDelay: "220ms" }}
        >
          <a
            href={BOOKLET_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md bg-timber-dark-brown px-7 py-3 text-base font-semibold text-white transition-all duration-300 hover:bg-timber-brown hover:shadow-lg hover:shadow-timber-brown/30"
          >
            Open Fullscreen Booklet
            <ExternalLink className="ml-2 h-4 w-4" />
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md border-2 border-timber-dark-brown px-7 py-3 text-base font-semibold text-timber-dark-brown transition-all duration-300 hover:bg-timber-dark-brown hover:text-white"
          >
            Request a Quote
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
