"use client";

import { useMemo, useState } from "react";
import { Apple, Info, Search, Wheat, X } from "lucide-react";
import { CATTLE_FEEDS_PRODUCTS, FRUITS_PRODUCTS } from "@/data/products";
import { ProductCard } from "./ProductCard";

type FilterTab = "all" | "fruits" | "cattle-feeds";

export function ProductCatalog() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredFruits = useMemo(() => {
    if (!normalizedQuery) return FRUITS_PRODUCTS;
    return FRUITS_PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const filteredFeeds = useMemo(() => {
    if (!normalizedQuery) return CATTLE_FEEDS_PRODUCTS;
    return CATTLE_FEEDS_PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const showFruits =
    (activeTab === "all" || activeTab === "fruits") &&
    filteredFruits.length > 0;
  const showCattleFeeds =
    (activeTab === "all" || activeTab === "cattle-feeds") &&
    filteredFeeds.length > 0;

  const totalMatches =
    (activeTab === "all" || activeTab === "fruits"
      ? filteredFruits.length
      : 0) +
    (activeTab === "all" || activeTab === "cattle-feeds"
      ? filteredFeeds.length
      : 0);

  return (
    <section id="products" className="py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold tracking-wider text-amber-900 uppercase">
            Product Catalog
          </span>
          <h2 className="font-display mt-3 text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            Wholesale Product Catalog
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600 sm:text-base">
            Add products to your cart, adjust your required bulk quantities, and
            submit a direct enquiry to our wholesale desk.
          </p>
        </div>

        {/* Mobile-First Filter & Search Toolbar */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-stone-200/90 bg-white p-3 shadow-xs sm:mt-8 sm:p-3.5 md:flex-row md:items-center md:justify-between">
          {/* Category Segmented Tabs - 3 equal columns on mobile, auto-fit on md+ */}
          <div
            role="tablist"
            aria-label="Product categories"
            className="grid w-full grid-cols-3 gap-1 rounded-xl bg-stone-100 p-1 md:inline-flex md:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "all"}
              onClick={() => setActiveTab("all")}
              className={`flex items-center justify-center rounded-lg px-2 py-2 text-xs font-semibold transition-all sm:px-3.5 sm:text-sm cursor-pointer ${
                activeTab === "all"
                  ? "bg-[#0d3b26] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <span>All ({filteredFruits.length + filteredFeeds.length})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "fruits"}
              onClick={() => setActiveTab("fruits")}
              className={`flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-all sm:gap-1.5 sm:px-3.5 sm:text-sm cursor-pointer ${
                activeTab === "fruits"
                  ? "bg-[#0d3b26] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Apple className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">Fruits</span>
              <span className="hidden sm:inline">
                Fresh Fruits ({filteredFruits.length})
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "cattle-feeds"}
              onClick={() => setActiveTab("cattle-feeds")}
              className={`flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-all sm:gap-1.5 sm:px-3.5 sm:text-sm cursor-pointer ${
                activeTab === "cattle-feeds"
                  ? "bg-[#0d3b26] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Wheat className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">Feeds</span>
              <span className="hidden sm:inline">
                Cattle Feeds ({filteredFeeds.length})
              </span>
            </button>
          </div>

          {/* Search Input (text-base on mobile prevents iOS zoom) */}
          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search fruits or cattle feeds..."
              aria-label="Search products"
              className="w-full rounded-xl border border-stone-200 bg-stone-50 py-2.5 pr-9 pl-10 text-base text-stone-900 placeholder:text-stone-400 transition-colors focus:border-emerald-700 focus:bg-white focus:ring-2 focus:ring-emerald-700/15 focus:outline-none sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-stone-400 hover:bg-stone-200/70 hover:text-stone-700 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Empty Search State */}
        {totalMatches === 0 && (
          <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
            <Search className="h-8 w-8 text-stone-400" />
            <h3 className="mt-3 text-base font-bold text-stone-900">
              No products match &ldquo;{searchQuery}&rdquo;
            </h3>
            <p className="mt-1 text-sm text-stone-500">
              Try searching for Banana, Mango, Cotton Seed, or Rice Bran.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveTab("all");
              }}
              className="mt-5 rounded-xl bg-[#0d3b26] px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-900 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Category 1: Fresh Fruits Wholesale */}
        {showFruits && (
          <div className="mt-10 sm:mt-12">
            <div className="flex flex-col gap-1 border-b border-stone-200 pb-3.5 sm:flex-row sm:items-end sm:justify-between sm:pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-stone-900 sm:text-2xl">
                  Fresh Fruits Wholesale
                </h3>
                <p className="text-xs font-medium text-emerald-800 sm:text-sm">
                  Direct orchard and mandi graded produce
                </p>
              </div>
              <p className="text-xs font-semibold text-stone-500">
                Showing {filteredFruits.length} of {FRUITS_PRODUCTS.length}{" "}
                items
              </p>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-3 text-xs text-emerald-950 sm:px-4 sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <p>
                <strong>Bulk Supply Note:</strong> Orders for retail fruit
                shops, juice centers, and special events are supplied promptly.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {filteredFruits.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}

        {/* Category 2: Cattle Feeds Wholesale */}
        {showCattleFeeds && (
          <div className="mt-12 sm:mt-16">
            <div className="flex flex-col gap-1 border-b border-stone-200 pb-3.5 sm:flex-row sm:items-end sm:justify-between sm:pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-stone-900 sm:text-2xl">
                  Cattle Feeds Wholesale
                </h3>
                <p className="text-xs font-medium text-amber-800 sm:text-sm">
                  Nutritious seeds, oil cakes, bran, grains, and pellet feeds
                </p>
              </div>
              <p className="text-xs font-semibold text-stone-500">
                Showing {filteredFeeds.length} of {CATTLE_FEEDS_PRODUCTS.length}{" "}
                items
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
              {filteredFeeds.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
