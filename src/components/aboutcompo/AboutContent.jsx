import { createElement } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Layers, Leaf, ShieldCheck, Zap } from "lucide-react";

const FEATURES = [
  {
    title: "Washed separately",
    description: "Your clothes are kept apart for a more personal, hygienic wash.",
    icon: Layers,
    iconClass: "bg-[#dff4f7] text-[#087a98]",
  },
  {
    title: "Express option",
    description: "A 24-hour turnaround option is available, subject to confirmation.",
    icon: Zap,
    iconClass: "bg-[#fff1d2] text-[#a75c00]",
  },
  {
    title: "Gentle detergents",
    description: "Everyday care designed to keep fabrics feeling fresh and comfortable.",
    icon: Leaf,
    iconClass: "bg-[#e2f4e9] text-[#24784a]",
  },
  {
    title: "Handled with care",
    description: "Special garments get considered attention from our local team.",
    icon: ShieldCheck,
    iconClass: "bg-[#e8eef8] text-[#315d91]",
  },
];

export default function AboutContent({ pageHeading = false }) {
  const Heading = pageHeading ? "h1" : "h2";

  return (
    <section id="about" className="relative overflow-hidden bg-[linear-gradient(135deg,#c6dce2_0%,#dce9ed_52%,#c9dfe5_100%)] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#dff4f7] blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        <div className="mb-8 grid items-end gap-5 md:grid-cols-[1fr_auto]">
          <div className="max-w-3xl">
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#087a98]">A little more time for you</p>
            <Heading className="text-3xl font-bold leading-tight tracking-[-0.045em] text-[#09254c] sm:text-5xl">
              We take the <span className="font-serif font-normal italic text-[#0786a5]">load</span> off your hands.
            </Heading>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#53677b] md:pb-1">
            Visit our East Tambaram shop for garment care and pickup requests that fit into your day.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ title, description, icon, iconClass }, index) => (
            <article
              key={title}
              className="group rounded-2xl border border-[#e1ebf0] bg-[#f8fbfc] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#8bd5e3] hover:bg-white hover:shadow-[0_14px_36px_rgba(7,51,82,.09)]"
              style={{ transitionDelay: `${index * 35}ms` }}
            >
              <span className={`mb-4 grid h-11 w-11 place-items-center rounded-xl ${iconClass} transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105`}>
                {createElement(icon, { size: 21 })}
              </span>
              <h3 className="text-base font-bold text-[#09254c]">{title}</h3>
              <p className="mt-1.5 text-sm leading-5 text-[#607386]">{description}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-start justify-between gap-5 rounded-2xl bg-gradient-to-br from-[#163957] via-[#17496a] to-[#236476] px-5 py-5 text-white shadow-[0_14px_38px_rgba(35,91,110,.18)] sm:flex-row sm:items-center sm:px-7">
          <div className="flex items-center gap-4">
            <img src="/divine-laundry-logo.png" alt="Divine Laundry" loading="lazy" className="w-36 transition duration-300 hover:scale-[1.03] hover:drop-shadow-[0_0_22px_rgba(171,231,231,.45)] sm:w-44" />
            <div className="hidden h-10 w-px bg-white/20 sm:block" />
            <p className="max-w-xs text-sm leading-5 text-blue-100/90">Laundry · Ironing · Dry Clean<br />31/15, IAF Rd, Vinoba nagar,<br />East Tambaram</p>
          </div>
          <Link to="/order" className="inline-flex items-center gap-2 rounded-full bg-[#67d9e8] px-5 py-3 text-sm font-extrabold text-[#062348] transition hover:-translate-y-0.5 hover:bg-[#9cebf0]">
            Book a pickup <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
