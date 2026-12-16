"use client";

import { useEffect, useState } from "react";
import { ShoppingBag } from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { HeroBanner } from "@/components/HeroBanner";
import { Navbar } from "@/components/Navbar";
import { ProductCatalog } from "@/components/ProductCatalog";
import { useCart } from "@/context/CartContext";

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
        className="flex w-full items-center justify-between gap-4 rounded-2xl bg-[#0b460b] px-4 py-3 text-sm font-bold text-white shadow-2xl ring-1 ring-[#d69412]/55 transition-transform hover:scale-[1.02] active:scale-[0.98] sm:px-5 sm:py-3.5 cursor-pointer"
      >
        <span className="flex items-center gap-2.5">
          <ShoppingBag className="h-4 w-4 text-[#e0a824]" />
          <span>
            {totalItems} {totalItems === 1 ? "item" : "items"} selected
          </span>
        </span>
        <span className="bg-brand-gold-gradient rounded-lg px-3 py-1 text-xs font-extrabold text-[#073207]">
          Review &amp; Enquire
        </span>
      </button>
    </div>
  );
}

export default function HomePage() {
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
  }, []);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <HeroBanner />
        <AboutSection />
        <ProductCatalog />
      </main>
      <Footer />
      <FloatingCartBar />
      <CartDrawer />
    </div>
  );
}
