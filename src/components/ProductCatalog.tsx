"use client";

import { useMemo, useState } from "react";
import { Apple, Search, Wheat, X } from "lucide-react";
import {
  CATTLE_FEEDS_PRODUCTS,
  FRUITS_PRODUCTS,
  PRODUCTS,
} from "@/data/products";
import { ProductCard } from "./ProductCard";

type FilterTab = "all" | "fruits" | "cattle-feeds";

export function ProductCatalog() {
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    const byCategory =
      activeTab === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeTab);

    if (!normalizedQuery) return byCategory;
    return byCategory.filter((p) =>
      p.name.toLowerCase().includes(normalizedQuery)
    );
  }, [activeTab, normalizedQuery]);

  const fruitsCount = useMemo(() => {
    if (!normalizedQuery) return FRUITS_PRODUCTS.length;
    return FRUITS_PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(normalizedQuery)
    ).length;
  }, [normalizedQuery]);

  const feedsCount = useMemo(() => {
    if (!normalizedQuery) return CATTLE_FEEDS_PRODUCTS.length;
    return CATTLE_FEEDS_PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(normalizedQuery)
    ).length;
  }, [normalizedQuery]);

  return (
    <section id="products" className="scroll-mt-28 pt-4 pb-12 sm:pt-5 sm:pb-14">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        {/* Filter & Search Toolbar (Search Left, Filter Right) */}
        <div className="flex flex-col gap-3 rounded-2xl border border-stone-200/90 bg-white p-3 shadow-xs sm:p-3.5 md:flex-row md:items-center md:justify-between">
          {/* Search Input (Left) */}
          <div className="relative w-full md:w-80">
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

          {/* Category Segmented Tabs (Right) */}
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
                  ? "bg-[#0b460b] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <span>All ({fruitsCount + feedsCount})</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "fruits"}
              onClick={() => setActiveTab("fruits")}
              className={`flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-all sm:gap-1.5 sm:px-3.5 sm:text-sm cursor-pointer ${
                activeTab === "fruits"
                  ? "bg-[#0b460b] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Apple className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">Fruits</span>
              <span className="hidden sm:inline">
                Fresh Fruits ({fruitsCount})
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "cattle-feeds"}
              onClick={() => setActiveTab("cattle-feeds")}
              className={`flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold transition-all sm:gap-1.5 sm:px-3.5 sm:text-sm cursor-pointer ${
                activeTab === "cattle-feeds"
                  ? "bg-[#0b460b] text-white shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              <Wheat className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">Feeds</span>
              <span className="hidden sm:inline">
                Cattle Feeds ({feedsCount})
              </span>
            </button>
          </div>
        </div>

        {/* Empty Search State */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300 bg-white px-6 py-14 text-center">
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
        ) : (
          /* Single Unified Product Grid */
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
