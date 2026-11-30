import { motion as Motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const SHOP_IMAGES = [
  { src: "/inside1.jpg", alt: "Divine Laundry shop and storefront" },
  { src: "/inside2.jpg", alt: "Divine Laundry sign and service offerings" },
  { src: "/inside3.jpg", alt: "Divine Laundry storefront" },
];

export default function LocalLaundryIntro() {
  return (
    <section className="bg-[#cddfe4] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-7 lg:grid-cols-[.72fr_1.28fr] lg:gap-10">
        <Motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#e7f3f4] to-[#f2f7f8] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#365f6e] shadow-[0_4px_16px_rgba(54,128,139,.08)]">
            <MapPin size={13} /> East Tambaram shop
          </span>
          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.04em] text-[#09254c] sm:text-4xl">
            Care that feels <span className="font-serif font-normal italic text-[#318c99]">close to home.</span>
          </h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-[#53677b]">
            Find us at 31/15, IAF Rd, Vinoba nagar, East Tambaram for laundry, ironing and dry cleaning from a team that cares about the details.
          </p>
          <Link to="/order" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#075d7c] transition hover:gap-3">
            Book a local pickup <ArrowUpRight size={16} />
          </Link>
        </Motion.div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
          {SHOP_IMAGES.map((image, index) => (
            <Motion.figure
              key={image.src}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`relative m-0 overflow-hidden rounded-xl bg-[#dce7ed] shadow-sm sm:rounded-2xl ${
                index === 1 ? "translate-y-3" : ""
              }`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" className="h-32 w-full object-cover transition duration-500 hover:scale-105 sm:h-44 lg:h-52" />
            </Motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
