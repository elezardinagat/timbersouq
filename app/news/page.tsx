import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import ExpoGallery from "@/components/ExpoGallery";

export const metadata: Metadata = {
  title: "TimberSouq at Wood Expo Dubai 2026 - News",
  description:
    "A look back at TimberSouq's Wood Expo Dubai 2026 showcase at Dubai World Trade Centre, with photos from the event.",
};

export default function NewsPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <div className="pt-20">
      <section className="bg-timber-dark-brown px-4 py-14 text-white sm:py-20">
        <div className="container mx-auto max-w-6xl">
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-timber-cream">
            <span className="h-px w-8 bg-timber-cream" />
            TimberSouq News
          </p>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Wood Expo Dubai 2026
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/80">
            A look back at three days of timber, conversations, and product
            ideas at Dubai World Trade Centre.
          </p>
        </div>
      </section>

      <article className="bg-[#f7f6f2] px-4 py-12 sm:py-16">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
            <div>
              <div className="mb-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-gray-600">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-timber-green" />
                  June 22-24, 2026
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-timber-green" />
                  Dubai World Trade Centre
                </span>
              </div>

              <h2 className="max-w-3xl font-display text-3xl font-bold leading-tight text-timber-dark-brown sm:text-4xl">
                TimberSouq brings its timber range to the show floor
              </h2>
              <p className="mt-6 max-w-3xl leading-relaxed text-gray-700">
                TimberSouq joined the 2026 Wood Expo at Dubai World Trade
                Centre, meeting visitors and presenting a closer look at the
                materials behind our work. The booth brought together
                scaffolding boards, LVL boards, film-faced plywood, H20 beams,
                and more of our timber range.
              </p>
              <p className="mt-4 max-w-3xl leading-relaxed text-gray-700">
                From the product displays to conversations around sourcing and
                project needs, the expo was a valuable opportunity to connect
                with the region&apos;s building and woodworking community. Take
                a look through a few moments from the event below.
              </p>
            </div>

            <aside className="h-fit border-l-2 border-timber-green pl-5 lg:mt-16">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-timber-green">
                Event notes
              </p>
              <p className="mt-3 font-display text-xl font-semibold text-timber-dark-brown">
                Wood Expo Dubai
              </p>
              <p className="mt-1 text-sm text-gray-600">June 22-24, 2026</p>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                Dubai World Trade Centre
                <br />
                Dubai, United Arab Emirates
              </p>
            </aside>
          </div>

          <div className="mt-12 border-t border-gray-300 pt-8 sm:mt-16">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-timber-green">
                  Photo story
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-timber-dark-brown sm:text-3xl">
                  On the show floor
                </h2>
              </div>
              <span className="shrink-0 text-sm text-gray-500">4 photos</span>
            </div>
            <ExpoGallery basePath={basePath} />
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-gray-300 pt-8 sm:flex-row sm:items-center">
            <p className="max-w-xl text-gray-700">
              Looking for timber products for an upcoming project? Our team is
              ready to help you find the right fit.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-timber-green px-5 py-3 font-semibold text-white transition-colors hover:bg-timber-dark-green"
            >
              Talk to our team
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
