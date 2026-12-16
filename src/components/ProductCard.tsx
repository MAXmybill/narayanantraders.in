"use client";

import Image from "next/image";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, updateQuantity, getItem } = useCart();
  const cartItem = getItem(product.id);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
        cartItem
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

        {cartItem && (
          <span className="absolute top-2 right-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm sm:top-2.5 sm:right-2.5 sm:h-6 sm:w-6">
            <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <h3 className="text-[13px] font-bold leading-snug text-stone-900 sm:text-base">
            {product.name}
          </h3>
          <p className="mt-0.5 text-[11px] font-medium text-stone-500">
            Unit: {product.defaultUnit}
          </p>
        </div>

        <div className="mt-3 sm:mt-4">
          {cartItem ? (
            <div className="flex items-center justify-between gap-1 rounded-xl border border-emerald-700/25 bg-emerald-50/90 p-1">
              <button
                type="button"
                onClick={() =>
                  updateQuantity(product.id, cartItem.quantity - 1)
                }
                aria-label={`Decrease quantity of ${product.name}`}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-emerald-900 shadow-xs transition-colors hover:bg-emerald-100 sm:h-8 sm:w-8 cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>

              <span className="min-w-0 truncate text-center text-[11px] font-extrabold text-emerald-950 sm:text-sm">
                {cartItem.quantity} {cartItem.unit}
              </span>

              <button
                type="button"
                onClick={() =>
                  updateQuantity(product.id, cartItem.quantity + 1)
                }
                aria-label={`Increase quantity of ${product.name}`}
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0d3b26] text-white shadow-xs transition-colors hover:bg-emerald-900 sm:h-8 sm:w-8 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addToCart(product)}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0d3b26] px-2.5 py-2 text-xs font-semibold text-white transition-all hover:bg-emerald-900 active:scale-[0.98] sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-sm cursor-pointer"
            >
              <ShoppingCart className="h-3.5 w-3.5 shrink-0 text-amber-300 sm:h-4 sm:w-4" />
              <span>Add to Cart</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
