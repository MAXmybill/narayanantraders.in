import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Narayanan Traders - Wholesale Fresh Fruits & Cattle Feeds | Karaikudi",
  description:
    "Narayanan Traders, Karaikudi - Trusted wholesale supplier of farm-fresh fruits and nutritious cattle feeds. Wholesale & Bulk Pre-Orders Only - No Retail.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${fraunces.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-emerald-200 selection:text-emerald-950">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
