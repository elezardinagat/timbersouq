"use client";

import { useEffect, useRef } from "react";

/*
 * Stylised silhouettes, drawn on a 1600 × 240 canvas with the ground at y=240.
 * Burj Khalifa is intentionally omitted: it is already the focal point of the
 * background photograph.
 */

const BurjAlArab = () => (
  <g>
    {/* spire + mast */}
    <rect x="196" y="6" width="3" height="40" />
    <rect x="192" y="40" width="9" height="200" />
    {/* sail */}
    <path d="M201 52 C258 78 300 140 304 240 L201 240 Z" />
    {/* cross bracing hint */}
    <path d="M201 150 L252 116 L254 120 L201 156 Z" opacity=".6" />
    {/* helipad */}
    <rect x="150" y="96" width="44" height="4" rx="2" />
    <path d="M176 100 L192 114 L192 108 L182 100 Z" />
    {/* island base */}
    <path d="M150 240 Q236 222 330 240 Z" />
  </g>
);

const Minaret = ({ x, top }: { x: number; top: number }) => (
  <g>
    <rect x={x - 5} y={top + 14} width="10" height={240 - top - 14} />
    <rect x={x - 8} y={top + 40} width="16" height="5" rx="1" />
    <rect x={x - 7} y={top + 80} width="14" height="4" rx="1" />
    <path d={`M${x - 6} ${top + 16} Q${x} ${top - 4} ${x + 6} ${top + 16} Z`} />
    <rect x={x - 0.8} y={top - 10} width="1.6" height="10" />
  </g>
);

const Dome = ({ cx, base, r, h }: { cx: number; base: number; r: number; h: number }) => (
  <g>
    <path
      d={`M${cx - r} ${base} C${cx - r} ${base - h * 0.7} ${cx - r * 0.35} ${base - h * 0.85} ${cx} ${base - h}
          C${cx + r * 0.35} ${base - h * 0.85} ${cx + r} ${base - h * 0.7} ${cx + r} ${base} Z`}
    />
    <rect x={cx - 0.9} y={base - h - 12} width="1.8" height="12" />
    <circle cx={cx} cy={base - h - 14} r="2.4" />
  </g>
);

const GrandMosque = () => (
  <g>
    <rect x="430" y="196" width="380" height="44" />
    <rect x="470" y="180" width="300" height="18" />
    <Dome cx={620} base={182} r={62} h={96} />
    <Dome cx={520} base={182} r={30} h={46} />
    <Dome cx={720} base={182} r={30} h={46} />
    <Dome cx={462} base={198} r={16} h={24} />
    <Dome cx={778} base={198} r={16} h={24} />
    <Minaret x={438} top={64} />
    <Minaret x={802} top={64} />
  </g>
);

const MuseumOfTheFuture = () => (
  <g>
    {/* torus with a hollow core */}
    <path
      fillRule="evenodd"
      d="M944 168 a86 54 0 1 0 172 0 a86 54 0 1 0 -172 0 Z
         M984 160 a48 20 0 1 0 96 0 a48 20 0 1 0 -96 0 Z"
    />
    {/* green mound */}
    <path d="M930 240 Q1030 196 1130 240 Z" />
  </g>
);

const QasrAlWatan = () => (
  <g>
    <rect x="1210" y="198" width="360" height="42" />
    <rect x="1250" y="176" width="280" height="24" />
    <rect x="1340" y="150" width="100" height="28" />
    <Dome cx={1390} base={152} r={48} h={66} />
    <Dome cx={1290} base={178} r={22} h={30} />
    <Dome cx={1490} base={178} r={22} h={30} />
    <Dome cx={1232} base={200} r={14} h={18} />
    <Dome cx={1548} base={200} r={14} h={18} />
  </g>
);

/** Low continuous horizon so the landmarks sit on one line. */
const Horizon = () => (
  <path d="M0 240 L0 230 Q400 222 800 230 T1600 228 L1600 240 Z" />
);

/* Tiny lit arched windows: warm accents that echo the city lights. */
const Windows = ({ xs, y }: { xs: number[]; y: number }) => (
  <g fill="#F6C75B" opacity=".55" stroke="none">
    {xs.map((x) => (
      <path key={x} d={`M${x} ${y + 12} L${x} ${y + 4} Q${x + 3} ${y} ${x + 6} ${y + 4} L${x + 6} ${y + 12} Z`} />
    ))}
  </g>
);

const svgStyle = {
  filter:
    "drop-shadow(0 -1px 0 rgba(246,199,91,.45)) drop-shadow(0 -6px 18px rgba(246,199,91,.28))",
};

export default function LandmarkSkyline({ animate }: { animate: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  // Subtle parallax: drifts with scroll and (on pointer devices) the cursor.
  useEffect(() => {
    const el = ref.current;
    if (!el || !animate) return;
    let scrollY = 0;
    let px = 0;
    let raf = 0;
    const apply = () => {
      raf = 0;
      el.style.transform = `translate3d(${px.toFixed(2)}px, ${(scrollY * -0.12).toFixed(2)}px, 0)`;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onScroll = () => {
      scrollY = Math.min(window.scrollY, window.innerHeight);
      queue();
    };
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      px = ((e.clientX / window.innerWidth) - 0.5) * -14;
      queue();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(raf);
    };
  }, [animate]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-[-16px] bottom-0 will-change-transform"
    >
      {/* Desktop / tablet: all four landmarks */}
      <svg
        viewBox="0 0 1600 240"
        preserveAspectRatio="xMidYMax meet"
        className="hidden w-full sm:block"
        style={svgStyle}
        fill="#070b16"
      >
        <Horizon />
        <BurjAlArab />
        <GrandMosque />
        <MuseumOfTheFuture />
        <QasrAlWatan />
        <Windows xs={[488, 512, 536, 590, 614, 638, 694, 718, 742]} y={204} />
        <Windows xs={[1266, 1300, 1334, 1440, 1474, 1508]} y={206} />
      </svg>

      {/* Mobile: simplified — Burj Al Arab + Grand Mosque only */}
      <svg
        viewBox="140 0 700 240"
        preserveAspectRatio="xMidYMax meet"
        className="block w-full sm:hidden"
        style={svgStyle}
        fill="#070b16"
      >
        <Horizon />
        <BurjAlArab />
        <GrandMosque />
      </svg>
    </div>
  );
}
