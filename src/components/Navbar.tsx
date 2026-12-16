"use client";

import { useState } from "react";
import { Menu, ShoppingBag, Sprout, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const NAV_LINKS = [
  { href: "#products", label: "Catalog" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#about", label: "About Us" },
];

export function Navbar() {
  const { totalItems, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 bg-white/95 backdrop-blur-md">
      {/* Top Wholesale Announcement Strip */}
      <div className="bg-[#0d3b26] px-3 py-2 text-center text-[11px] font-medium tracking-wide text-emerald-100 sm:px-4 sm:text-xs">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
          <strong className="font-semibold text-amber-300">
            Wholesale &amp; Bulk Pre-Orders Only
          </strong>
          <span className="hidden sm:inline">- No Retail Sales - Karaikudi</span>
          <span className="sm:hidden">- No Retail</span>
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3.5 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        <a href="#top" className="group flex items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0d3b26] text-amber-400 shadow-sm ring-1 ring-emerald-900/10 transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10">
            <Sprout className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="leading-tight">
            <p className="font-display whitespace-nowrap text-[15px] font-bold tracking-tight text-stone-900 sm:text-xl">
              Narayanan Traders
            </p>
            <p className="whitespace-nowrap text-[10px] font-semibold tracking-wider text-emerald-800 uppercase sm:text-[11px] sm:tracking-widest">
              Fruits &amp; Cattle Feeds
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-semibold text-stone-600 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-emerald-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Cart + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open Enquiry Cart (${totalItems} items)`}
            className="group relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#0d3b26] text-white shadow-sm transition-all hover:bg-emerald-900 active:scale-[0.98] sm:h-auto sm:w-auto sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm sm:font-semibold cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4 text-amber-300 transition-transform group-hover:-rotate-6" />
            <span className="hidden sm:inline">Enquiry Cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-[11px] font-extrabold text-emerald-950 ring-2 ring-white sm:static sm:px-1.5 sm:ring-0">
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
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-stone-700 transition-colors hover:bg-emerald-50 hover:text-emerald-900"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
