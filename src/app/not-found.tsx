import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 px-4 text-center">
      <h1 className="text-4xl font-extrabold text-emerald-950">404</h1>
      <p className="mt-2 text-base font-semibold text-stone-700">
        Page not found
      </p>
      <Link
        href="/"
        className="mt-5 rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
      >
        Back to Narayanan Traders
      </Link>
    </div>
  );
}
