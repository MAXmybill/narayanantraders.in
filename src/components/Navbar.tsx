"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { scrollToSection } from "@/lib/scroll";

const NAV_LINKS = [
  { id: "products", label: "Catalog" },
  { id: "how-it-works", label: "How It Works" },
  { id: "about", label: "About Us" },
];

export function Navbar() {
  const { totalItems, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
      {/* Top Wholesale Announcement Strip */}
      <div className="bg-[#0b460b] px-3 py-2 text-center text-[11px] font-medium tracking-wide text-green-50 sm:px-4 sm:text-xs">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
          <span className="bg-brand-gold-gradient h-1.5 w-1.5 shrink-0 rounded-full" />
          <strong className="text-brand-gold-metallic font-bold">
            Wholesale &amp; Bulk Pre-Orders Only
          </strong>
          <span className="hidden sm:inline">- No Retail Sales - Karaikudi</span>
          <span className="sm:hidden">- No Retail</span>
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        <button
          type="button"
          onClick={() => scrollToSection("top")}
          aria-label="Narayanan Traders - Back to top"
          className="group flex items-center text-left cursor-pointer"
        >
          <div className="relative h-10 w-36 shrink-0 sm:h-12 sm:w-44">
            <Image
              src="/images/products/NTS logo transparent.png"
              alt="Narayanan Traders"
              fill
              priority
              sizes="(max-width: 640px) 144px, 176px"
              className="object-contain object-left"
            />
          </div>
        </button>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-semibold text-stone-600 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="transition-colors hover:text-emerald-900 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Controls: Cart + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open Enquiry Cart (${totalItems} items)`}
            className="group relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b460b] text-white shadow-sm transition-all hover:bg-[#145c14] active:scale-[0.98] sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm sm:font-semibold cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-[#e0a824] transition-transform group-hover:-rotate-6" />
            <span className="hidden sm:inline">Enquiry Cart</span>
            {totalItems > 0 && (
              <span className="bg-brand-gold-gradient absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-extrabold text-[#073207] ring-2 ring-white sm:static sm:px-1.5 sm:ring-0">
                {totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-700 transition-colors hover:bg-stone-100 md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-stone-200 bg-white px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection(link.id);
                }}
                className="rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold text-stone-700 transition-colors hover:bg-emerald-50 hover:text-emerald-900 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
