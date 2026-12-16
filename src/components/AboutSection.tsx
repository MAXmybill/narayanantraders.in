import {
  Building2,
  ClipboardList,
  Leaf,
  MailCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";

const ORDER_STEPS = [
  {
    step: "01",
    icon: ShoppingCart,
    title: "Select Wholesale Items",
    desc: "Browse Fresh Fruits and Cattle Feeds and add the items your shop or farm needs.",
  },
  {
    step: "02",
    icon: ClipboardList,
    title: "Specify Bulk Quantities",
    desc: "Open your Enquiry Cart and choose quantities in Kg, Crates, or Bags.",
  },
  {
    step: "03",
    icon: MailCheck,
    title: "Send Direct Enquiry",
    desc: "Submit your contact details to email your requirement directly to our team.",
  },
];

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: "Direct Farm & Mandi Sourcing",
    desc: "Freshly graded fruits and nutritious cattle feeds sourced directly from orchards and wholesale mandis.",
  },
  {
    icon: Truck,
    title: "Prompt Bulk Fulfillment",
    desc: "Dependable wholesale supply tailored for retail shops, juice centers, dairy farms, and special events.",
  },
  {
    icon: Building2,
    title: "Karaikudi Trading Hub",
    desc: "Trusted regional partner committed to consistent grading, honest weights, and long-term relationships.",
  },
];

export function AboutSection() {
  return (
    <>
      {/* How Bulk Ordering Works Strip */}
      <section
        id="how-it-works"
        className="scroll-mt-28 border-b border-stone-200/80 bg-[#f3f1ec] py-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {ORDER_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-white p-5 shadow-xs"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-950 text-amber-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-widest text-amber-700 uppercase">
                      Step {item.step}
                    </p>
                    <h3 className="mt-0.5 text-sm font-bold text-stone-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-stone-600">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section
        id="about"
        className="scroll-mt-28 border-b border-stone-200/80 bg-white py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-900 uppercase ring-1 ring-emerald-900/10">
                About Us
              </span>
              <h2 className="font-display mt-3.5 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
                Built on Trust, Freshness, and Wholesale Reliability
              </h2>
              <p className="mt-5 text-base leading-relaxed text-stone-700 sm:text-lg">
                Narayanan Traders is a trusted wholesale trading business based
                in Karaikudi. We source freshly graded fruits directly from
                orchards and wholesale mandis, along with nutritious cattle
                feeds, and supply them in bulk to retail shops, juice centers,
                and farms.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone-500 sm:text-base">
                By focusing exclusively on wholesale and bulk pre-orders, we
                maintain strict quality sorting, reliable stock availability,
                and timely dispatch for every business partner we serve.
              </p>
              <div className="mt-5 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3 text-xs font-medium text-emerald-950 sm:text-sm">
                <strong>Bulk Supply Note:</strong> Orders for retail fruit
                shops, juice centers, and special events are supplied promptly.
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-stone-200/80 bg-[#faf9f6] p-5 transition-all hover:border-emerald-300 hover:bg-emerald-50/30"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0d3b26] text-amber-300 shadow-xs">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-stone-900 sm:text-base">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-stone-600 sm:text-sm">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
