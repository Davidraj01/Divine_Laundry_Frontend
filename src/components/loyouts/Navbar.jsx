import { useCallback, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { MapPin, Menu, Phone, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/service" },
  { label: "Pricing", to: "/pricing" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const closeMenu = useCallback(() => setIsOpen(false), []);

  return (
    <Motion.nav
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="fixed top-0 z-40 w-full"
    >
      <div className="absolute inset-0 border-b border-[#b8d5df] bg-[#e8f3f5]/95 shadow-[0_5px_24px_rgba(7,55,82,0.12),0_0_25px_rgba(45,165,180,.08)] backdrop-blur-xl" />
      <div className="relative mx-auto flex w-full max-w-[90rem] items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-12">
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="Divine Laundry home"
          className="z-50 flex shrink-0 items-center"
        >
          <img
            src="/divine-laundry-logo.png"
            alt="Divine Laundry — Laundry, Ironing, Dry Clean"
            className="h-9 w-[132px] object-contain sm:h-11 sm:w-[185px]"
          />
        </Link>

        <span aria-label="East Tambaram branch" className="inline-flex max-w-[110px] shrink items-center gap-1 rounded-full border border-[#dce9e9] bg-[#f5f9f9] px-2 py-1.5 text-[9px] font-extrabold text-[#32556c] shadow-[0_2px_12px_rgba(37,111,126,.08)] sm:max-w-none sm:gap-1.5 sm:px-3 sm:py-2 sm:text-[11px]">
          <MapPin size={13} className="shrink-0 text-[#318c99]" />
          <span className="truncate">East Tambaram<span className="hidden sm:inline"> Branch</span></span>
        </span>

        <div className="hidden items-center gap-5 text-[13px] font-semibold xl:flex">
          {NAV_LINKS.map((item) => {
            const isActive = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`group relative py-3 transition-colors ${
                  isActive ? "text-[#08789b]" : "text-[#344b64] hover:text-[#08789b]"
                }`}
              >
                {item.label}
                <span className={`absolute inset-x-0 bottom-1 h-0.5 origin-left rounded-full bg-[#29b8d5] transition-transform ${
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`} />
              </Link>
            );
          })}
        </div>

        <div className="z-50 flex shrink-0 items-center gap-2 sm:gap-3">
          <a
            href="tel:+919994264467"
            aria-label="Call Divine Laundry"
            className="hidden h-10 items-center gap-2 rounded-full border border-[#cbdce8] px-4 text-sm font-bold text-[#123662] transition hover:border-[#20a9c7] hover:bg-[#effaff] md:flex"
          >
            <Phone size={15} /> <span>Call</span>
          </a>
          <Link
            to="/order"
            className="hidden rounded-full bg-[#092a5a] px-4 py-2.5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(8,42,90,.2)] transition hover:-translate-y-0.5 hover:bg-[#0d4779] hover:shadow-lg sm:block sm:px-5 sm:text-sm"
          >
            Book a Pickup
          </Link>
          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="rounded-xl p-2 text-[#123662] transition hover:bg-[#eaf7fa] hover:text-[#08789b] xl:hidden"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <Motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="relative overflow-hidden border-b border-[#b8d5df] bg-[#e8f3f5] shadow-xl xl:hidden"
          >
            <div className="mx-auto flex max-w-3xl flex-col gap-1 px-5 py-4 sm:px-8">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className={`rounded-xl px-3 py-2.5 text-base font-semibold transition ${
                    location.pathname === item.to
                      ? "bg-[#eaf7fa] text-[#08789b]"
                      : "text-[#344b64] hover:bg-[#f1f8fb] hover:text-[#08789b]"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a href="tel:+919994264467" className="mt-2 flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#123662]">
                <Phone size={16} /> +91 99942 64467
              </a>
              <Link
                to="/order"
                onClick={closeMenu}
                className="mt-1 rounded-xl bg-[#092a5a] px-4 py-3 text-center font-bold text-white"
              >
                Book a Pickup
              </Link>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.nav>
  );
}
