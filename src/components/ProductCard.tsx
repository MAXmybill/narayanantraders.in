"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Product, QuantityUnit } from "@/types";

const UNITS: QuantityUnit[] = ["Kg", "Crates", "Bags"];

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, updateQuantity, getItem, getItemsByProduct } = useCart();
  const [selectedUnit, setSelectedUnit] = useState<QuantityUnit>(
    product.defaultUnit
  );

  const activeCartItem = getItem(product.id, selectedUnit);
  const allProductItems = getItemsByProduct(product.id);
  const isInCart = allProductItems.length > 0;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
        isInCart
          ? "border-emerald-600/60 shadow-md ring-2 ring-emerald-700/15"
          : "border-stone-200/90 shadow-xs hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
      }`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className={`absolute top-2 left-2 rounded-full px-2 py-0.5 text-[10px] font-semibold backdrop-blur-md sm:top-2.5 sm:left-2.5 sm:px-2.5 sm:text-[11px] ${
            product.category === "fruits"
              ? "bg-[#0d3b26]/85 text-amber-300"
              : "bg-amber-950/85 text-amber-200"
          }`}
        >
          {product.category === "fruits" ? "Fresh Fruit" : "Cattle Feed"}
        </span>

        {isInCart && (
          <span className="absolute top-2 right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm sm:top-2.5 sm:right-2.5 sm:h-6 sm:w-6">
            <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="min-w-0 text-[13px] font-bold leading-snug text-stone-900 sm:text-base">
              {product.name}
            </h3>

            <select
              value={selectedUnit}
              onChange={(e) => setSelectedUnit(e.target.value as QuantityUnit)}
              aria-label={`Select unit for ${product.name}`}
              className="shrink-0 rounded-lg border border-stone-200 bg-stone-50 px-1.5 py-1 text-[11px] font-semibold text-stone-700 transition-colors hover:border-emerald-600 focus:border-emerald-700 focus:bg-white focus:outline-none sm:px-2 sm:text-xs cursor-pointer"
            >
              {UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>

          {allProductItems.length > 0 && (
            <p className="mt-1.5 truncate text-[11px] font-semibold text-emerald-700">
              In cart:{" "}
              {allProductItems
                .map((i) => `${i.quantity} ${i.unit}`)
                .join(", ")}
            </p>
          )}
        </div>

        <div className="mt-3 sm:mt-4">
          {activeCartItem ? (
            <div className="flex items-center justify-between gap-1 rounded-xl border border-emerald-700/25 bg-emerald-50/90 p-1">
              <button
                type="button"
                onClick={() =>
                  updateQuantity(
                    product.id,
                    selectedUnit,
                    activeCartItem.quantity - 1
                  )
                }
                aria-label={`Decrease ${selectedUnit} quantity of ${product.name}`}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-900 shadow-xs transition-colors hover:bg-emerald-100 sm:h-8 sm:w-8 cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>

              <span className="min-w-0 truncate text-center text-[11px] font-extrabold text-emerald-950 sm:text-sm">
                {activeCartItem.quantity} {activeCartItem.unit}
              </span>

              <button
                type="button"
                onClick={() =>
                  updateQuantity(
                    product.id,
                    selectedUnit,
                    activeCartItem.quantity + 1
                  )
                }
                aria-label={`Increase ${selectedUnit} quantity of ${product.name}`}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0d3b26] text-white shadow-xs transition-colors hover:bg-emerald-900 sm:h-8 sm:w-8 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product, selectedUnit)}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0d3b26] px-2.5 py-2 text-xs font-semibold text-white transition-all hover:bg-emerald-900 active:scale-[0.98] sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-sm cursor-pointer"
            >
              <ShoppingCart className="h-3.5 w-3.5 shrink-0 text-amber-300 sm:h-4 sm:w-4" />
              <span>Add ({selectedUnit})</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
