import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

const QUICK_LINKS = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/service"],
  ["Pricing", "/pricing"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#061d3d] text-white">
      <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-[#1bb4d3]/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-9 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-10 lg:py-14">
        <div>
          <Link to="/" className="mb-4 inline-flex rounded-xl transition duration-300 hover:scale-[1.02] hover:drop-shadow-[0_0_24px_rgba(119,205,213,.4)]">
            <img
              src="/divine-laundry-logo.png"
              alt="Divine Laundry"
              className="h-auto w-[220px]"
              loading="lazy"
            />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-blue-100/70">
            Professional garment care from our East Tambaram shop, with convenient pickup requests and thoughtful fabric care.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://www.instagram.com/divinelaundry.tambaram/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Divine Laundry on Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white/85 transition hover:-translate-y-0.5 hover:bg-[#29b8d5] hover:text-[#062047]"
            >
              <Instagram size={17} />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61583915370572"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Divine Laundry on Facebook"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white/85 transition hover:-translate-y-0.5 hover:bg-[#29b8d5] hover:text-[#062047]"
            >
              <Facebook size={17} />
            </a>
            <a
              href="https://wa.me/919994264467"
              aria-label="Message Divine Laundry on WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-white/85 transition hover:-translate-y-0.5 hover:bg-[#29b8d5] hover:text-[#062047]"
            >
              <MessageCircle size={17} />
            </a>
          </div>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#66d7ea]">Explore</h2>
          <ul className="space-y-2.5 text-sm text-blue-100/75">
            {QUICK_LINKS.map(([label, path]) => (
              <li key={path}>
                <Link to={path} className="transition-colors hover:text-white">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#66d7ea]">Our services</h2>
          <ul className="space-y-2.5 text-sm text-blue-100/75">
            <li>Wash &amp; fold laundry</li>
            <li>Dry cleaning</li>
            <li>Steam ironing</li>
            <li>Shoe cleaning</li>
            <li>Home-fabric care</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#8acbd2]">Visit our East Tambaram shop</h2>
          <ul className="space-y-3 text-sm text-blue-100/75">
            <li>
              <a href="tel:+919994264467" className="flex items-center gap-3 transition-colors hover:text-white">
                <Phone size={16} className="shrink-0 text-[#66d7ea]" /> +91 99942 64467
              </a>
            </li>
            <li>
              <a href="mailto:info@divinelaundry.in" className="flex items-center gap-3 transition-colors hover:text-white">
                <Mail size={16} className="shrink-0 text-[#66d7ea]" /> info@divinelaundry.in
              </a>
            </li>
            <li className="flex items-start gap-3 leading-relaxed">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#66d7ea]" />
              <span>31/15, IAF Rd, Vinoba nagar,<br />East Tambaram, Tambaram,<br />Tamil Nadu 600059</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-4 text-center text-xs text-blue-100/55 sm:px-8 md:flex-row md:text-left">
          <p>© 2026 Divine Laundry. All rights reserved.</p>
          <p>Monday–Saturday · 8 AM–8 PM</p>
        </div>
      </div>
    </footer>
  );
}
