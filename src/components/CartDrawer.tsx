"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Loader2,
  Mail,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { QuantityUnit } from "@/types";

const UNITS: QuantityUnit[] = ["Kg", "Crates", "Bags"];

interface SubmittedSummary {
  enquiryRef: string;
  itemCount: number;
  customerName: string;
  phone: string;
}

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    removeFromCart,
    updateQuantity,
    updateUnit,
    clearCart,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] =
    useState<SubmittedSummary | null>(null);

  // Lock background scroll and allow Escape key to close drawer
  useEffect(() => {
    if (!isDrawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setErrorMessage(null);
        setSubmittedSummary(null);
        closeDrawer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const handleClose = () => {
    setErrorMessage(null);
    if (submittedSummary) {
      setSubmittedSummary(null);
    }
    closeDrawer();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    const submittedCount = items.length;
    const submittedName = customerName.trim();
    const submittedPhone = phone.trim();

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: submittedName,
          phone: submittedPhone,
          location: location.trim(),
          notes: notes.trim(),
          honeypot,
          items: items.map((item) => ({
            id: item.product.id,
            name: item.product.name,
            category: item.product.category,
            quantity: item.quantity,
            unit: item.unit,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Unable to send enquiry. Please try again."
        );
      }

      clearCart();
      setCustomerName("");
      setPhone("");
      setLocation("");
      setNotes("");
      setSubmittedSummary({
        enquiryRef: data.enquiryRef || "NT-CONFIRMED",
        itemCount: submittedCount,
        customerName: submittedName,
        phone: submittedPhone,
      });
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Bulk Order Enquiry Cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-stone-950/55 backdrop-blur-xs transition-opacity"
        onClick={handleClose}
      />

      {/* Drawer Panel (uses 100dvh for mobile browser bars & virtual keyboards) */}
      <div className="animate-slide-in-right relative z-10 flex h-[100dvh] w-full max-w-md flex-col bg-white shadow-2xl">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-stone-200 px-4 py-3.5 sm:px-5 sm:py-4">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0d3b26] text-amber-300 shadow-xs sm:h-10 sm:w-10">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-stone-900 sm:text-base">
                Enquiry Cart ({items.length})
              </h2>
              <p className="text-[11px] text-stone-500 sm:text-xs">
                Wholesale &amp; bulk pre-order enquiry
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:px-5 sm:py-5">
          {submittedSummary ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <h3 className="font-display mt-4 text-2xl font-bold text-stone-900">
                Enquiry Sent!
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone-600">
                Thank you, <strong>{submittedSummary.customerName}</strong>.
                Your bulk enquiry has been emailed to Narayanan Traders.
              </p>

              <div className="mt-6 w-full rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-left text-xs text-emerald-950">
                <div className="flex items-center justify-between border-b border-emerald-200/80 pb-2">
                  <span className="text-emerald-800">Reference ID</span>
                  <span className="font-mono font-bold">
                    {submittedSummary.enquiryRef}
                  </span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-emerald-800">Products Requested</span>
                  <span className="font-bold">
                    {submittedSummary.itemCount}{" "}
                    {submittedSummary.itemCount === 1 ? "item" : "items"}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="text-emerald-800">Callback Number</span>
                  <span className="font-semibold">{submittedSummary.phone}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="mt-6 w-full rounded-xl bg-[#0d3b26] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 cursor-pointer"
              >
                Continue Browsing Catalog
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-stone-100 text-stone-400">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <h3 className="mt-4 text-base font-bold text-stone-900">
                Your enquiry cart is empty
              </h3>
              <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-stone-500">
                Browse our Fresh Fruits and Cattle Feeds catalog and add the
                items you want to enquire about.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 rounded-xl bg-[#0d3b26] px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-900 cursor-pointer"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items Header + Clear All */}
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold tracking-wider text-stone-500 uppercase">
                  Selected Items ({items.length})
                </p>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs font-semibold text-stone-500 transition-colors hover:text-red-600 cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              {/* Cart Items List */}
              <ul className="space-y-3">
                {items.map(({ product, quantity, unit }) => (
                  <li
                    key={product.id}
                    className="flex gap-3 rounded-xl border border-stone-200 bg-stone-50/70 p-2.5 sm:p-3"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-stone-200 sm:h-16 sm:w-16">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-stone-900">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-stone-500 sm:text-xs">
                            {product.category === "fruits"
                              ? "Fresh Fruits"
                              : "Cattle Feeds"}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="rounded-lg p-1 text-stone-400 transition-colors hover:bg-red-50 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-lg border border-stone-200 bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 items-center justify-center text-stone-600 hover:bg-stone-100 cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <input
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={100000}
                            value={quantity}
                            onChange={(e) =>
                              updateQuantity(
                                product.id,
                                Number(e.target.value) || 1
                              )
                            }
                            aria-label={`Quantity for ${product.name}`}
                            className="w-12 border-x border-stone-200 py-1 text-center text-sm font-bold text-stone-900 focus:outline-none sm:w-14 sm:text-xs"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(product.id, quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 items-center justify-center text-stone-600 hover:bg-stone-100 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <select
                          value={unit}
                          onChange={(e) =>
                            updateUnit(
                              product.id,
                              e.target.value as QuantityUnit
                            )
                          }
                          aria-label={`Unit for ${product.name}`}
                          className="h-8 rounded-lg border border-stone-200 bg-white px-2.5 text-xs font-semibold text-stone-700 focus:border-emerald-700 focus:outline-none"
                        >
                          {UNITS.map((u) => (
                            <option key={u} value={u}>
                              {u}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Enquiry Form (text-base on mobile prevents iOS Safari zoom) */}
              <form
                id="enquiry-form"
                onSubmit={handleSubmit}
                className="space-y-3.5 border-t border-stone-200 pt-5"
              >
                <div>
                  <h3 className="text-sm font-extrabold text-stone-900">
                    Your Contact Details
                  </h3>
                  <p className="text-xs text-stone-500">
                    We will receive your selected items via email and contact
                    you with wholesale rates and availability.
                  </p>
                </div>

                {/* Hidden Honeypot */}
                <input
                  type="text"
                  name="companyWebsite"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div>
                  <label
                    htmlFor="customerName"
                    className="block text-xs font-semibold text-stone-700"
                  >
                    Name / Shop Name *
                  </label>
                  <input
                    id="customerName"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g., Sri Murugan Fruit Stall"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-base text-stone-900 placeholder:text-stone-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold text-stone-700"
                  >
                    Mobile / WhatsApp Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., +91 98765 43210"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-base text-stone-900 placeholder:text-stone-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block text-xs font-semibold text-stone-700"
                  >
                    City / Delivery Location *
                  </label>
                  <input
                    id="location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Karaikudi"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-base text-stone-900 placeholder:text-stone-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-none sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-xs font-semibold text-stone-700"
                  >
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred delivery date, timing, or special requirements..."
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-base text-stone-900 placeholder:text-stone-400 focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15 focus:outline-none sm:text-sm"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                  >
                    {errorMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0d3b26] px-4 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Enquiry...</span>
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4 text-amber-300" />
                      <span>Send Bulk Enquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
