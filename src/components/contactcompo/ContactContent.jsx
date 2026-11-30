import { useState } from "react";
import { ArrowRight, CheckCircle2, Clock3, Facebook, Instagram, LoaderCircle, Mail, MapPin, Phone } from "lucide-react";
import { api } from "../../libs/api-routes";

const INITIAL_FORM = { name: "", email: "", phone: "", message: "" };
const SHOP_MAP_URL = "https://www.google.com/maps/place/Divine+Laundry+Tambaram/@12.9143322,80.1240159,17z/data=!4m6!3m5!1s0x3a525f1669b10899:0x61dd684de559f54b!8m2!3d12.9143322!4d80.1265908!16s%2Fg%2F11myzflt0_?hl=en-US&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";
const SHOP_MAP_EMBED_URL = "https://maps.google.com/maps?q=12.9143322,80.1265908&z=17&output=embed";

export default function ContactContent({ pageHeading = false }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const directEmailHref = `mailto:info@divinelaundry.in?subject=${encodeURIComponent(
    `Website inquiry from ${form.name || "website visitor"}`,
  )}&body=${encodeURIComponent(
    [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "Not provided"}`,
      "",
      "Message:",
      form.message,
    ].join("\n"),
  )}`;

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submitMessage(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setIsSubmitting(true);
    try {
      const result = await api.submitContact(form);
      setSuccess(result.message);
      setForm(INITIAL_FORM);
    } catch (requestError) {
      setError(
        requestError instanceof TypeError
          ? "We couldn't connect to our contact service. Your message is still here; you can email us directly below."
          : requestError.message,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="bg-[linear-gradient(135deg,#c6dce2_0%,#dce9ed_52%,#c9dfe5_100%)] px-5 py-12 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 max-w-3xl">
          <span className="mb-2 block text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#087a98]">We’re happy to help</span>
          {pageHeading ? (
            <h1 className="text-3xl font-bold tracking-tight text-[#09254c] sm:text-5xl">
              Let’s make your <span className="font-serif font-normal italic text-[#0786a5]">wardrobe</span> divine.
            </h1>
          ) : (
            <h2 className="text-3xl font-bold tracking-tight text-[#09254c] sm:text-5xl">
              Let’s make your <span className="font-serif font-normal italic text-[#0786a5]">wardrobe</span> divine.
            </h2>
          )}
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#53677b] sm:text-base">
            Ask about a garment, pickup, or the right service for you. We’ll get back to you during business hours.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-3">
            <ContactCard icon={<Phone size={19} />} label="Call us" value="+91 99942 64467" href="tel:+919994264467" />
            <ContactCard icon={<Mail size={19} />} label="Email us" value="info@divinelaundry.in" href="mailto:info@divinelaundry.in" />
            <ContactCard icon={<MapPin size={19} />} label="Visit our shop" value="31/15, IAF Rd, Vinoba nagar, East Tambaram, Tambaram, Tamil Nadu 600059" href={SHOP_MAP_URL} />
            <div className="flex items-start gap-4 rounded-xl border border-[#dce7ed] bg-white p-4 shadow-sm">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e1f4f7] text-[#087a98]"><Clock3 size={18} /></span>
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#607386]">Service hours</p>
                <p className="mt-1 text-sm font-bold text-[#09254c]">Monday–Saturday, 8 AM–8 PM</p>
                <p className="mt-1 text-xs text-[#718398]">Closed on Sundays</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://www.instagram.com/divinelaundry.tambaram/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Divine Laundry on Instagram"
                className="flex items-center gap-3 rounded-xl border border-[#dce7ed] bg-white p-4 text-[#09254c] shadow-sm transition hover:-translate-y-0.5 hover:border-[#d989a6] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087a98]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#fce8ef] text-[#c13584]"><Instagram size={20} /></span>
                <span>
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#607386]">Follow us</span>
                  <span className="mt-1 block text-sm font-bold">Instagram</span>
                </span>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61583915370572"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Divine Laundry on Facebook"
                className="flex items-center gap-3 rounded-xl border border-[#dce7ed] bg-white p-4 text-[#09254c] shadow-sm transition hover:-translate-y-0.5 hover:border-[#8bb8eb] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087a98]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e8f1ff] text-[#1877f2]"><Facebook size={20} /></span>
                <span>
                  <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#607386]">Follow us</span>
                  <span className="mt-1 block text-sm font-bold">Facebook</span>
                </span>
              </a>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#b8d2d9] shadow-[0_8px_24px_rgba(18,59,89,.12)]">
              <iframe
                title="Divine Laundry Tambaram exact shop location"
                src={SHOP_MAP_EMBED_URL}
                className="h-52 w-full sm:h-56"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={SHOP_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl border border-[#b8d2d9] bg-gradient-to-br from-[#163957] via-[#17496a] to-[#236476] p-5 text-white shadow-[0_12px_30px_rgba(18,59,89,.2),0_0_22px_rgba(60,151,164,.16)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(18,59,89,.28),0_0_30px_rgba(60,151,164,.28)]"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/15 text-[#a6e3e5] shadow-[0_0_20px_rgba(131,220,224,.22)]">
                <MapPin size={23} />
              </span>
              <span>
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#a6e3e5]">Exact shop pin</span>
                <span className="mt-1 block text-base font-bold">Open Divine Laundry in Google Maps</span>
                <span className="mt-1 block text-xs text-white/75">Tap to open the shop’s precise location</span>
              </span>
            </a>
          </div>

          <form onSubmit={submitMessage} className="rounded-2xl border border-[#dce7ed] bg-white p-5 shadow-[0_12px_36px_rgba(7,30,61,.07)] sm:p-7">
            <h2 className="text-xl font-extrabold text-[#09254c]">Send us a message</h2>
            <p className="mb-5 mt-1.5 text-sm text-[#607386]">Share a few details and our team will be in touch.</p>
            {error && (
              <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
                <p>{error}</p>
                <a href={directEmailHref} className="mt-2 inline-block font-bold underline underline-offset-2">
                  Email your message to info@divinelaundry.in
                </a>
              </div>
            )}
            {success && <p role="status" className="mb-5 flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"><CheckCircle2 className="mt-0.5 shrink-0" size={17} />{success}</p>}

            <div className="grid gap-5 sm:grid-cols-2">
              <ContactField label="Your name">
                <input name="name" autoComplete="name" maxLength={100} required value={form.name} onChange={updateField} placeholder="Full name" />
              </ContactField>
              <ContactField label="Email address">
                <input name="email" type="email" autoComplete="email" maxLength={254} required value={form.email} onChange={updateField} placeholder="you@example.com" />
              </ContactField>
              <ContactField label="Phone number (optional)" className="sm:col-span-2">
                <input name="phone" type="tel" autoComplete="tel" maxLength={30} value={form.phone} onChange={updateField} placeholder="+91 99942 64467" />
              </ContactField>
              <ContactField label="How can we help?" className="sm:col-span-2">
                <textarea name="message" rows={6} maxLength={2000} required value={form.message} onChange={updateField} placeholder="Tell us what you need..." />
              </ContactField>
            </div>
            <button type="submit" disabled={isSubmitting} className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-[#092a5a] px-6 py-3.5 font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#0b6383] disabled:cursor-wait disabled:opacity-70">
              {isSubmitting ? <><LoaderCircle className="animate-spin" size={18} /> Sending...</> : <>Send message <ArrowRight size={18} /></>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon, label, value, href }) {
  const content = (
    <>
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e1f4f7] text-[#087a98]">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#607386]">{label}</span>
        <span className="mt-1 block text-sm font-semibold leading-relaxed text-[#09254c]">{value}</span>
      </span>
    </>
  );
  return href ? (
    <a href={href} className="flex items-start gap-4 rounded-xl border border-[#dce7ed] bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-[#9bd9e3] hover:shadow-md">{content}</a>
  ) : (
    <div className="flex items-start gap-4 rounded-xl border border-[#dce7ed] bg-white p-4 shadow-sm">{content}</div>
  );
}

function ContactField({ label, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#53677b]">{label}</span>
      <span className="block rounded-xl border border-[#dce7ed] bg-white px-4 transition focus-within:border-[#42b9cb] focus-within:ring-4 focus-within:ring-[#42b9cb]/10 [&>input]:w-full [&>input]:bg-transparent [&>input]:py-3 [&>input]:text-sm [&>input]:text-[#12243b] [&>input]:outline-none [&>input]:placeholder:text-[#8b9aaa] [&>textarea]:w-full [&>textarea]:resize-y [&>textarea]:bg-transparent [&>textarea]:py-3 [&>textarea]:text-sm [&>textarea]:text-[#12243b] [&>textarea]:outline-none [&>textarea]:placeholder:text-[#8b9aaa]">
        {children}
      </span>
    </label>
  );
}
