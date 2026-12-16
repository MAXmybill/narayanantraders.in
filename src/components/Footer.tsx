"use client";

import Image from "next/image";
import { Clock, MapPin, ShieldCheck } from "lucide-react";
import { scrollToSection } from "@/lib/scroll";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#0b460b] pb-24 text-green-50 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-12 md:gap-10">
          <div className="sm:col-span-2 md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src="/images/products/NTS Logo.png (2).png"
                  alt="Narayanan Traders Logo"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  Narayanan Traders
                </p>
                <p className="text-brand-gold-metallic text-[11px] font-bold tracking-widest uppercase">
                  Karaikudi Wholesale Hub
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-emerald-200/85">
              Trusted wholesale supplier of fresh fruits and nutritious cattle
              feeds. Operating strictly on a wholesale and bulk pre-order basis
              for shops, juice centers, farms, and events.
            </p>
          </div>

          <div className="space-y-3 md:col-span-3">
            <p className="text-brand-gold-metallic text-xs font-bold tracking-wider uppercase">
              Quick Links
            </p>
            <ul className="space-y-2 text-xs font-medium text-emerald-100/90">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("products")}
                  className="hover:text-white cursor-pointer"
                >
                  Catalog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("how-it-works")}
                  className="hover:text-white cursor-pointer"
                >
                  How It Works
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection("about")}
                  className="hover:text-white cursor-pointer"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <p className="text-brand-gold-metallic text-xs font-bold tracking-wider uppercase">
              Operations
            </p>
            <div className="space-y-2.5 text-xs text-emerald-100/90">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a824]" />
                <span>Karaikudi, Tamil Nadu</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a824]" />
                <span>6:00 AM - 9:00 PM (Pre-Orders Only)</span>
              </p>
              <p className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#e0a824]" />
                <span>Wholesale &amp; Bulk Orders Only - No Retail</span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-center text-xs text-green-100/75">
          &copy; {new Date().getFullYear()} Narayanan Traders, Karaikudi. All
          rights reserved.
        </div>
      </div>
    </footer>
  );
}
