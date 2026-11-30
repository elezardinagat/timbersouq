/**
 * Seasonal homepage hero campaigns.
 *
 * Times are ISO-8601 strings with an explicit UTC offset, so they resolve to a
 * fixed instant no matter which timezone the visitor's browser is set to.
 * Gulf Standard Time (GST) is UTC+04:00 all year (no daylight saving).
 *
 * To reuse next year (or for another holiday), add or edit an entry here.
 * `end` is exclusive: the campaign hero disappears at exactly that instant.
 */

export type HeroCampaignId = "national-day";

export interface HeroCampaign {
  id: HeroCampaignId;
  /** Human-readable label, used for logs/debugging only. */
  label: string;
  /** Inclusive start, ISO-8601 with offset. */
  start: string;
  /** Exclusive end, ISO-8601 with offset. */
  end: string;
}

export const HERO_CAMPAIGNS: readonly HeroCampaign[] = [
  {
    id: "national-day",
    label: "UAE 55th National Day (Eid Al Etihad) 2026",
    start: "2026-12-02T00:00:00+04:00", // = 2026-12-01T20:00:00Z
    end: "2026-12-04T00:00:00+04:00", // = 2026-12-03T20:00:00Z
  },
];

/** Query-string key used to force a hero for previews, e.g. `/?hero=national-day`. */
export const HERO_PREVIEW_PARAM = "hero";

export type HeroVariant = HeroCampaignId | "default";

const VARIANTS: readonly HeroVariant[] = [
  "default",
  ...HERO_CAMPAIGNS.map((c) => c.id),
];

export function isHeroVariant(value: string | null): value is HeroVariant {
  return value !== null && (VARIANTS as readonly string[]).includes(value);
}

/** Returns the campaign active at `now` (epoch ms), or null. */
export function getActiveCampaign(now: number): HeroCampaign | null {
  return (
    HERO_CAMPAIGNS.find(
      (c) => now >= Date.parse(c.start) && now < Date.parse(c.end),
    ) ?? null
  );
}

/**
 * Milliseconds until the next campaign boundary (any start or end after `now`),
 * or null if none is upcoming. Lets an open tab switch heroes on time.
 */
export function msUntilNextBoundary(now: number): number | null {
  const upcoming = HERO_CAMPAIGNS.flatMap((c) => [
    Date.parse(c.start),
    Date.parse(c.end),
  ]).filter((t) => t > now);
  return upcoming.length ? Math.min(...upcoming) - now : null;
}
