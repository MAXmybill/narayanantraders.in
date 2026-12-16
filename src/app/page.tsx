"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, ShoppingBag, X } from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { HeroBanner } from "@/components/HeroBanner";
import { Navbar } from "@/components/Navbar";
import { ProductCatalog } from "@/components/ProductCatalog";
import { useCart } from "@/context/CartContext";

function CartToast() {
  const { toast, dismissToast, openDrawer, isDrawerOpen } = useCart();

  if (!toast || isDrawerOpen) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-fade-in-up fixed right-3.5 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] left-3.5 z-30 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-xl border border-emerald-700/30 bg-stone-900 px-3.5 py-2.5 text-xs font-medium text-white shadow-xl sm:right-6 sm:bottom-22 sm:left-auto sm:px-4 sm:py-3"
    >
      <span className="flex min-w-0 items-center gap-2">
        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        <span className="truncate">{toast.text}</span>
      </span>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => {
            dismissToast();
            openDrawer();
          }}
          className="rounded-md bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-emerald-950 hover:bg-amber-300 cursor-pointer"
        >
          View
        </button>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="rounded-md p-1 text-stone-400 hover:text-white cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

function FloatingCartBar() {
  const { totalItems, openDrawer, isDrawerOpen } = useCart();
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("top");
    if (!heroEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show floating cart only after scrolling past the green hero section
        setPastHero(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  if (totalItems === 0 || isDrawerOpen || !pastHero) return null;

  return (
    <div className="animate-fade-in-up fixed right-3.5 bottom-[calc(0.875rem+env(safe-area-inset-bottom))] left-3.5 z-30 mx-auto max-w-md sm:right-6 sm:bottom-6 sm:left-auto sm:w-auto">
      <button
        type="button"
        onClick={openDrawer}
        className="flex w-full items-center justify-between gap-4 rounded-2xl bg-[#0d3b26] px-4 py-3 text-sm font-bold text-white shadow-2xl ring-1 ring-amber-400/40 transition-transform hover:scale-[1.02] active:scale-[0.98] sm:px-5 sm:py-3.5 cursor-pointer"
      >
        <span className="flex items-center gap-2.5">
          <ShoppingBag className="h-4 w-4 text-amber-300" />
          <span>
            {totalItems} {totalItems === 1 ? "product" : "products"} selected
          </span>
        </span>
        <span className="rounded-lg bg-amber-400 px-3 py-1 text-xs font-extrabold text-emerald-950">
          Review &amp; Enquire
        </span>
      </button>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <HeroBanner />
        <AboutSection />
        <ProductCatalog />
      </main>
      <Footer />
      <CartToast />
      <FloatingCartBar />
      <CartDrawer />
    </div>
  );
}
