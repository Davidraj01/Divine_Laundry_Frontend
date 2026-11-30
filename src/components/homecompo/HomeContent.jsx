import { motion as Motion } from "framer-motion";
import { ArrowRight, Clock3, MapPin, Phone, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function HomeContent() {
  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#16304b] px-5 pb-14 pt-24 text-white sm:px-8 sm:pb-16 sm:pt-28 lg:min-h-[78svh] lg:px-12 lg:py-20">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60"
        src="/washing-service.mp4"
        poster="/inside4.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(9,27,47,.70)_0%,rgba(10,38,61,.54)_48%,rgba(9,34,56,.42)_100%)]" />
      <div className="pointer-events-none absolute -right-36 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full border border-[#8ed8de]/20 shadow-[0_0_80px_rgba(114,205,211,.08)]" />
      <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-[25rem] w-[25rem] rounded-full border border-[#8ed8de]/15" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr] lg:gap-14">
        <Motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="relative z-10"
        >
          <img
            src="/divine-laundry-logo.png"
            alt="Divine Laundry — Laundry, Ironing, Dry Clean"
            className="mb-6 h-auto w-[235px] drop-shadow-[0_0_26px_rgba(115,210,220,.4)] transition duration-500 hover:scale-[1.02] hover:drop-shadow-[0_0_42px_rgba(143,227,233,.72)] sm:w-[290px]"
            fetchPriority="high"
          />
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-[#e2f5f5] shadow-[0_0_22px_rgba(125,215,220,.12)]">
            <Sparkles size={14} /> East Tambaram · Local shop
          </span>
          <h1 className="max-w-2xl text-[2.8rem] font-bold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-[4.25rem]">
            Laundry day,
            <span className="mt-1 block font-serif font-normal italic text-[#68d7e9]">handled beautifully.</span>
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-blue-100/80 sm:text-base">
            Thoughtful wash, dry cleaning and ironing from our East Tambaram shop. Request a pickup and let our team take it from here.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/order"
              className="group inline-flex items-center gap-3 rounded-full bg-[#75cbd5] px-6 py-3.5 text-sm font-extrabold text-[#082c43] shadow-[0_12px_30px_rgba(47,173,190,.2)] transition hover:-translate-y-0.5 hover:bg-[#91d8df] hover:shadow-[0_16px_34px_rgba(47,173,190,.3)]"
            >
              Book a pickup <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href="tel:+919994264467"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/10"
            >
              <Phone size={16} /> Call the shop
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-xs font-medium text-blue-100/80 sm:text-sm">
            <span className="inline-flex items-center gap-2"><Clock3 size={15} className="text-[#68d7e9]" /> Laundry typically ready in 48 hours</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-white"><MapPin size={15} className="text-[#a6e3e5]" /> East Tambaram, Chennai</span>
          </div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, scale: 0.96, x: 18 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[31rem]"
        >
          <div className="absolute -inset-3 rotate-2 rounded-[2rem] border border-[#5dd6ed]/25 bg-[#5dd6ed]/5" />
          <div className="relative overflow-hidden rounded-[1.65rem] border border-white/20 bg-[#09254c] p-2 shadow-[0_28px_90px_rgba(0,0,0,.42)]">
            <img
              src="/inside4.jpg"
              alt="Divine Laundry team handing over freshly laundered clothes"
              className="h-[18rem] w-full rounded-[1.2rem] object-cover sm:h-[24rem]"
            />
            <div className="absolute inset-x-2 bottom-2 rounded-b-[1.2rem] bg-gradient-to-t from-[#041a38]/95 via-[#041a38]/55 to-transparent px-5 pb-5 pt-16 text-right sm:px-6 sm:pb-6">
              <p className="ml-auto text-xs font-bold uppercase tracking-[0.15em] text-[#8ce4ef]">Care, close to home</p>
              <p className="ml-auto mt-1 max-w-[14rem] text-xl font-semibold text-white sm:text-2xl">Fresh clothes.<br />Less on your list.</p>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-3 rounded-2xl border border-[#d6eff4] bg-white px-4 py-3 text-[#09254c] shadow-xl sm:-left-7 sm:px-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#39728a]">Everyday laundry</p>
            <p className="mt-0.5 text-xl font-extrabold">₹120 <span className="text-xs font-semibold text-[#547187]">/ kg</span></p>
          </div>
        </Motion.div>
      </div>
    </section>
  );
}
