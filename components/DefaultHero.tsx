import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BrochureModalButton from "@/components/BrochureModalButton";

export default function DefaultHero() {
  return (
    /* Hero Section - full width/height with background image */
    <section
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 text-white"
      style={{
        backgroundImage:
          "linear-gradient(115deg, rgba(45, 64, 52, 0.82), rgba(47, 33, 24, 0.75)), url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        className="absolute inset-0 hero-animated-bg"
        style={{
          // backgroundImage:
          //   "linear-gradient(135deg, rgba(141, 90, 60, 0.45) 0%, rgba(30, 64, 45, 0.55) 50%, rgba(44, 44, 44, 0.55) 100%)",
          // mixBlendMode: "multiply",
          backgroundImage:
            "linear-gradient(63deg, rgb(141 90 60 / 0%) 0%, rgb(30 64 45 / 0%) 50%, rgba(44, 44, 44, 0.55) 100%)",
          mixBlendMode: "color-dodge",
        }}
      ></div>

      {/* Ambient blobs */}
      <div className="absolute top-10 left-8 w-64 h-64 bg-timber-green/15 rounded-full blur-3xl float-soft"></div>
      <div
        className="absolute bottom-6 right-8 w-80 h-80 bg-timber-brown/15 rounded-full blur-3xl float-soft"
        style={{ animationDelay: "0.8s" }}
      ></div>

      <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
        <h1 className="fade-in-up delay-1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 leading-tight">
          Premium Timber & Wood Products
        </h1>
        <p className="fade-in-up delay-2 text-xl sm:text-2xl md:text-3xl mb-8 text-gray-100 leading-relaxed">
          Reliable sourcing, quality assurance, and on-time delivery across
          the region.
        </p>
        <div className="fade-in-up delay-3 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-white text-timber-dark-brown px-8 py-4 rounded-md hover:bg-gray-100 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02]"
          >
            Request a Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-4 rounded-md hover:bg-white hover:text-timber-dark-brown transition-all duration-300 font-semibold text-lg backdrop-blur-sm hover:shadow-xl hover:scale-[1.02]"
          >
            View Products
          </Link>
          <BrochureModalButton />
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-sm text-gray-100">
        <span className="mb-2">Scroll</span>
        <div className="w-7 h-12 border-2 border-white rounded-full flex items-start justify-center pt-2 animate-bounce">
          <div className="w-1 h-3 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
