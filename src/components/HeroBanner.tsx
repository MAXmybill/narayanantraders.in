"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

const HERO_STATS = [
  { value: "19+", label: "Wholesale Items" },
  { value: "Direct", label: "Mandi & Farm" },
  { value: "6AM-9PM", label: "Pre-Orders" },
];

const HERO_IMAGES = [
  { src: "/images/products/mango.jpg", alt: "Wholesale seasonal mangoes" },
  { src: "/images/products/banana-red.jpg", alt: "Wholesale red bananas" },
  { src: "/images/products/cotton-seed.jpg", alt: "Wholesale cotton seed" },
  {
    src: "/images/products/groundnut-cake.jpg",
    alt: "Wholesale groundnut oil cake",
  },
];

export function HeroBanner() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100dvh-6rem)] items-center overflow-hidden bg-gradient-to-br from-[#073207] via-[#0b460b] to-[#135c13] text-white lg:block lg:min-h-0"
    >
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full bg-[#d69412]/15 blur-3xl sm:h-[28rem] sm:w-[28rem]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[#3b9a14]/15 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-11 lg:px-8 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d69412]/50 bg-[#073207]/75 px-3 py-1 text-[11px] font-semibold text-[#e6b333] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-xs">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span>Karaikudi, Tamil Nadu - Wholesale Supply Hub</span>
            </div>

            <h1 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Farm-Fresh Fruits &amp; Quality Cattle Feeds in Bulk.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-emerald-100/90 sm:mt-5 sm:text-lg">
              Narayanan Traders connects retail fruit shops, juice centers,
              dairy farms, and event buyers directly with graded produce and
              nutritious cattle feeds at reliable wholesale volumes.
            </p>

            {/* Mobile-first full-width stacked CTAs, inline on sm+ */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection("products")}
                className="bg-brand-gold-gradient inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-[#073207] shadow-lg shadow-black/25 transition-all active:scale-[0.98] sm:w-auto cursor-pointer"
              >
                <span>Explore Wholesale Catalog</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("about")}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#d69412]/50 bg-[#073207]/45 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#073207]/75 sm:w-auto cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4 text-[#e0a824]" />
                <span>About Our Business</span>
              </button>
            </div>

            {/* Trust Metrics Bar */}
            <div className="mt-6 grid grid-cols-3 gap-2.5 border-t border-[#d69412]/35 pt-5 sm:mt-7 sm:max-w-lg sm:gap-4 sm:pt-5">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-brand-gold-metallic text-base font-extrabold sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-green-100/80 sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Compact 4-Photo Strip */}
          <div className="grid grid-cols-4 gap-2 sm:gap-3 lg:hidden">
            {HERO_IMAGES.map((img) => (
              <div
                key={img.src}
                className="relative aspect-square overflow-hidden rounded-xl ring-1 ring-white/15 shadow-md"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Desktop Curated Product Bento Grid */}
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="grid grid-cols-2 gap-3.5">
              <div className="space-y-3.5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-xl">
                  <Image
                    src="/images/products/mango.jpg"
                    alt="Wholesale seasonal mangoes"
                    fill
                    priority
                    sizes="280px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-xl">
                  <Image
                    src="/images/products/cotton-seed.jpg"
                    alt="Wholesale cotton seed cattle feed"
                    fill
                    priority
                    sizes="280px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-3.5 pt-7">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-xl">
                  <Image
                    src="/images/products/banana-red.jpg"
                    alt="Wholesale red bananas"
                    fill
                    priority
                    sizes="280px"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-xl">
                  <Image
                    src="/images/products/groundnut-cake.jpg"
                    alt="Wholesale groundnut oil cake"
                    fill
                    priority
                    sizes="280px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating Wholesale Verification Badge */}
            <div className="absolute -bottom-4 -left-6 flex items-center gap-3 rounded-2xl border border-[#d69412]/50 bg-[#073207]/95 px-4 py-3 shadow-2xl backdrop-blur-md">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d69412]/20 text-[#e6b333]">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">
                  Bulk Pre-Order Dispatch
                </p>
                <p className="text-[11px] text-green-100/80">
                  Graded daily for shops &amp; farms
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
