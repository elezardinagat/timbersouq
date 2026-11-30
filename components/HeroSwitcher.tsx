"use client";

import { useEffect, useState } from "react";
import DefaultHero from "@/components/DefaultHero";
import NationalDayHero from "@/components/NationalDayHero";
import {
  HERO_PREVIEW_PARAM,
  type HeroVariant,
  getActiveCampaign,
  isHeroVariant,
  msUntilNextBoundary,
} from "@/lib/campaigns";

// setTimeout overflows above ~24.8 days; re-check at least this often.
const MAX_TIMEOUT_MS = 2_147_483_647;

function resolveVariant(): HeroVariant {
  const forced = new URLSearchParams(window.location.search).get(
    HERO_PREVIEW_PARAM,
  );
  if (isHeroVariant(forced)) return forced;
  return getActiveCampaign(Date.now())?.id ?? "default";
}

/**
 * Picks the homepage hero in the browser (the site is a static export, so the
 * build-time date is meaningless). Until mounted, renders a same-height
 * neutral placeholder so neither hero flashes or shifts layout.
 */
export default function HeroSwitcher() {
  const [variant, setVariant] = useState<HeroVariant | null>(null);

  useEffect(() => {
    setVariant(resolveVariant());

    // If the tab stays open across a campaign boundary, switch on time.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      const ms = msUntilNextBoundary(Date.now());
      if (ms === null) return;
      timer = setTimeout(
        () => {
          setVariant(resolveVariant());
          schedule();
        },
        Math.min(ms + 1000, MAX_TIMEOUT_MS),
      );
    };
    schedule();
    return () => clearTimeout(timer);
  }, []);

  if (variant === "national-day") return <NationalDayHero />;
  if (variant === "default") return <DefaultHero />;

  return (
    <section
      aria-hidden="true"
      className="relative w-full min-h-screen bg-[#1f2620]"
    />
  );
}
