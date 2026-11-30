import { ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const SERVICES = [
  {
    title: "Laundry",
    service: "Wash & Fold",
    description: "Everyday wash, dry and fold with fabric-safe care.",
    image: "https://images.pexels.com/photos/4700411/pexels-photo-4700411.jpeg",
    note: "From ₹120 / kg",
  },
  {
    title: "Dry Cleaning",
    service: "Dry Cleaning",
    description: "Specialist attention for suits, sarees and delicate pieces.",
    image: "https://images.pexels.com/photos/11450438/pexels-photo-11450438.jpeg",
    note: "From ₹200",
  },
  {
    title: "Shoe Cleaning",
    service: "Shoe Cleaning",
    description: "A refresh for your favourite sneakers and everyday shoes.",
    image: "https://images.pexels.com/photos/16319448/pexels-photo-16319448.jpeg",
    note: "₹250 / pair",
  },
  {
    title: "Steam Ironing",
    service: "Steam Ironing",
    description: "Smooth, crisp garments with a professional steam finish.",
    image: "https://images.pexels.com/photos/7641487/pexels-photo-7641487.jpeg",
    note: "₹12 / piece",
  },
  {
    title: "Home Fabrics",
    service: "Home Fabric Care",
    description: "Care for curtains, bedsheets and other home-fabric essentials.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    note: "Ask us for a quote",
  },
];

export default function ServiceContent({ pageHeading = false }) {
  const Heading = pageHeading ? "h1" : "h2";

  return (
    <section id="services" className="bg-[linear-gradient(135deg,#c6dce2_0%,#dce9ed_52%,#c9dfe5_100%)] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-2 inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#087a98]">
              <Sparkles size={14} /> Care for every kind of day
            </p>
            <Heading className="text-3xl font-bold leading-tight tracking-[-0.045em] text-[#09254c] sm:text-5xl">
              Good care for your <span className="font-serif font-normal italic text-[#0786a5]">everyday.</span>
            </Heading>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#53677b]">
            Choose the service that suits your clothes. Unsure? Our team can help you decide.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <article
              key={service.title}
              className="group relative min-h-[17rem] overflow-hidden rounded-2xl bg-[#09254c] shadow-[0_8px_24px_rgba(9,37,76,.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(9,37,76,.2)]"
              style={{ transitionDelay: `${index * 25}ms` }}
            >
              <img
                src={service.image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041b39]/95 via-[#082654]/25 to-[#082654]/5 transition group-hover:from-[#041b39]/90" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="mb-2 inline-flex rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-[#a6f1f5] backdrop-blur-md">
                  {service.note}
                </span>
                <h3 className="text-xl font-bold text-white">{service.title}</h3>
                <p className="mt-1 max-w-xs text-sm leading-5 text-blue-50/80">{service.description}</p>
                <Link
                  to={`/order?service=${encodeURIComponent(service.service)}`}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#83e6ef]"
                >
                  Book service <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
