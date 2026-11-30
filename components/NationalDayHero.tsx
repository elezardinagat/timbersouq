"use client";

import { useEffect, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Tajawal } from "next/font/google";
import { ArrowRight } from "lucide-react";
import FireworksCanvas from "@/components/national-day/FireworksCanvas";
import LandmarkSkyline from "@/components/national-day/LandmarkSkyline";

const arabic = Tajawal({
  subsets: ["arabic"],
  weight: ["500", "800"],
  display: "swap",
});

const BG_SRC = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/uae-national-days.webp`;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    onChange();
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/** Word that rises out of a clipping mask, delayed by `d` seconds. */
function Reveal({ children, d, className = "" }: { children: React.ReactNode; d: number; className?: string }) {
  return (
    <span className="nd-mask">
      <span className={`nd-rise ${className}`} style={{ "--d": `${d}s` } as CSSProperties}>
        {children}
      </span>
    </span>
  );
}

/** Static bursts shown instead of the fireworks canvas for reduced motion. */
function StaticBursts() {
  const bursts = [
    { pos: "left-[4%] top-[14%] w-28 sm:left-[10%] sm:w-44", colors: ["#EF3340", "#FFFFFF"] },
    { pos: "right-[4%] top-[10%] w-32 sm:right-[10%] sm:w-52", colors: ["#2BD46F", "#F6C75B"] },
    { pos: "right-[14%] top-[38%] hidden w-28 md:block", colors: ["#FFFFFF", "#EF3340"] },
  ];
  return (
    <>
      {bursts.map((b, bi) => (
        <svg key={bi} aria-hidden="true" viewBox="-50 -50 100 100" className={`absolute aspect-square opacity-70 ${b.pos}`}>
          {Array.from({ length: 28 }, (_, i) => {
            const a = (i / 28) * Math.PI * 2;
            const r2 = i % 2 ? 34 : 48;
            return (
              <line
                key={i}
                x1={Math.cos(a) * 6}
                y1={Math.sin(a) * 6}
                x2={Math.cos(a) * r2}
                y2={Math.sin(a) * r2}
                stroke={b.colors[i % b.colors.length]}
                strokeWidth={1.6}
                strokeLinecap="round"
              />
            );
          })}
          <circle r="3" fill="#F6C75B" />
        </svg>
      ))}
    </>
  );
}

export default function NationalDayHero() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      aria-labelledby="national-day-heading"
      className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#060a18] pb-36 pt-28 text-white sm:pb-48 lg:pb-56"
    >
      {/* Background photo with slow Ken Burns zoom */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <Image
          src={BG_SRC}
          alt="The Dubai skyline at dusk, with the illuminated Burj Khalifa rising above the city lights"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="nd-kenburns object-cover object-[50%_30%]"
        />
      </div>

      {/* Readability overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 48%, rgba(4,8,22,.62) 0%, rgba(4,8,22,.25) 70%, transparent 100%)," +
            "linear-gradient(180deg, rgba(4,8,22,.70) 0%, rgba(4,8,22,.35) 30%, rgba(4,8,22,.55) 62%, rgba(6,10,24,.96) 100%)",
        }}
      />

      {/* Fireworks (or a static celebratory version) */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {reducedMotion ? <StaticBursts /> : <FireworksCanvas />}
      </div>

      {/* Flag hoist band on the leading edge */}
      <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-[#EF3340] sm:w-2" />

      {/* Giant outlined "55" watermark */}
      <span
        aria-hidden="true"
        className="nd-outline pointer-events-none absolute left-1/2 top-[46%] -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-display font-extrabold leading-none"
      >
        55
      </span>

      {/* Content */}
      <div className="container relative z-10 mx-auto max-w-4xl px-4 text-center">
        <p className="nd-fade mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-white backdrop-blur-sm sm:text-sm" style={{ "--d": "0.05s" } as CSSProperties}>
          <span aria-hidden="true" className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-[#EF3340]" />
            <span className="h-2 w-2 rounded-full bg-[#00843D] ring-1 ring-white/40" />
            <span className="h-2 w-2 rounded-full bg-white" />
          </span>
          Eid Al Etihad · 1971 – 2026
        </p>

        <h1 id="national-day-heading" className="mb-6 font-display font-bold">
          <span className="block text-[2.4rem] leading-[1.08] xs:text-5xl sm:text-6xl lg:text-7xl">
            <Reveal d={0.2}>Happy</Reveal>{" "}
            <Reveal d={0.32} className="nd-gold">55th</Reveal>
            <br />
            <Reveal d={0.44}>UAE</Reveal> <Reveal d={0.56}>National</Reveal>{" "}
            <Reveal d={0.68}>Day</Reveal>
          </span>
          <span
            lang="ar"
            dir="rtl"
            className={`${arabic.className} mt-4 block text-4xl font-extrabold leading-[1.35] sm:text-5xl lg:text-6xl`}
          >
            <Reveal d={0.9} className="nd-gold">عيد الاتحاد الـ55</Reveal>
          </span>
        </h1>

        <div aria-hidden="true" className="nd-fade nd-ribbon mx-auto mb-6 h-1 w-40 rounded-full sm:w-56" style={{ "--d": "1.1s" } as CSSProperties} />

        <p className="nd-fade mx-auto mb-9 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl" style={{ "--d": "1.2s" } as CSSProperties}>
          From all of us at TimberSouq: congratulations to the UAE on 55 years of
          unity. We&rsquo;re proud to supply the materials that help build the
          nation&rsquo;s ambitions.
        </p>

        <div className="nd-fade flex flex-col justify-center gap-4 sm:flex-row" style={{ "--d": "1.35s" } as CSSProperties}>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-white px-8 py-4 text-lg font-semibold text-timber-dark-brown shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-gray-100 hover:shadow-xl"
          >
            Request a Quote
            <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center rounded-md border-2 border-white px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:bg-white hover:text-timber-dark-brown hover:shadow-xl"
          >
            View Products
          </Link>
        </div>
      </div>

      {/* Landmark silhouettes */}
      <LandmarkSkyline animate={!reducedMotion} />

      {/* Animated flag-colour ribbon along the bottom edge */}
      <div aria-hidden="true" className="nd-ribbon-band absolute inset-x-0 bottom-0 h-1" />
    </section>
  );
}
