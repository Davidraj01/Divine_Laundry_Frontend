import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

const PLANS = [
  {
    title: "Laundry",
    service: "Wash & Fold",
    price: "120",
    unit: "/ kg",
    subtitle: "Wash, dry & fold",
    features: ["Premium detergents", "Separate wash", "Typically 48-hour turnaround"],
  },
  {
    title: "Dry Cleaning",
    service: "Dry Cleaning",
    price: "200",
    unit: "starting",
    subtitle: "For special-care pieces",
    features: ["Suits & sarees", "Garment-wise pricing", "Express option available"],
    popular: true,
  },
  {
    title: "Steam Ironing",
    service: "Steam Ironing",
    price: "15",
    unit: "/ piece",
    subtitle: "A crisp, smooth finish",
    features: ["Professional steam press", "Saree pleating", "Same-day option"],
  },
  {
    title: "Shoe Care",
    service: "Shoe Cleaning",
    price: "250",
    unit: "/ pair",
    subtitle: "A fresh step forward",
    features: ["Deep cleaning", "Deodorizing", "Care based on shoe condition"],
  },
];

export default function PricingContent({ pageHeading = false }) {
  const Heading = pageHeading ? "h1" : "h2";

  return (
    <section id="pricing" className="bg-[#cadfe5] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#087a98]">Clear and simple</p>
            <Heading className="text-3xl font-bold leading-tight tracking-[-0.045em] text-[#09254c] sm:text-5xl">
              Lovely care. <span className="font-serif font-normal italic text-[#0786a5]">Fair prices.</span>
            </Heading>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#53677b]">
            Starting rates for popular services. Final pricing can vary by garment, fabric and care required.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan) => (
            <article
              key={plan.title}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 sm:p-6 ${
                plan.popular
                  ? "border-[#09254c] bg-[#09254c] text-white shadow-[0_16px_34px_rgba(9,37,76,.18)]"
                  : "border-[#dfe9ef] bg-[#f7fafb] text-[#09254c] hover:border-[#9bd9e3] hover:bg-white hover:shadow-[0_14px_32px_rgba(9,37,76,.09)]"
              }`}
            >
              {plan.popular && (
                <span className="absolute right-4 top-4 rounded-full bg-[#63d5e5] px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em] text-[#062348]">
                  Popular
                </span>
              )}
              <p className={`text-xs font-extrabold uppercase tracking-[0.14em] ${plan.popular ? "text-[#7fe2ec]" : "text-[#087a98]"}`}>
                {plan.title}
              </p>
              <div className="mt-4 flex min-h-14 items-baseline gap-1">
                <span className={`text-sm font-bold ${plan.popular ? "text-[#9cebf0]" : "text-[#0786a5]"}`}>₹</span>
                <span className="text-5xl font-extrabold tracking-[-0.06em]">{plan.price}</span>
                <span className={`ml-1 text-xs font-semibold ${plan.popular ? "text-blue-100/70" : "text-[#718398]"}`}>{plan.unit}</span>
              </div>
              <p className={`mt-1 text-sm ${plan.popular ? "text-blue-100/75" : "text-[#607386]"}`}>{plan.subtitle}</p>

              <ul className="my-5 flex-1 space-y-3 border-t border-current/10 pt-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-xs leading-5">
                    <Check size={15} className={`mt-0.5 shrink-0 ${plan.popular ? "text-[#71deeb]" : "text-[#0786a5]"}`} />
                    <span className={plan.popular ? "text-blue-50/85" : "text-[#53677b]"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={`/order?service=${encodeURIComponent(plan.service)}`}
                className={`flex items-center justify-between rounded-full px-4 py-2.5 text-xs font-extrabold transition ${
                  plan.popular
                    ? "bg-[#63d5e5] text-[#062348] hover:bg-[#a1edf1]"
                    : "bg-[#09254c] text-white hover:bg-[#0b6383]"
                }`}
              >
                Choose service <span className="grid h-7 w-7 place-items-center rounded-full bg-white/15"><ArrowRight size={14} /></span>
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-4 text-center text-[11px] text-[#77899a]">Prices may vary depending on fabric type, garment condition and stains.</p>
      </div>
    </section>
  );
}
