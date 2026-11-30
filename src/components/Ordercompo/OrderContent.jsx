import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, LoaderCircle, MapPin, MessageCircle, Phone, User } from "lucide-react";
import { api } from "../../libs/api-routes";

const SERVICES = [
  "Wash & Fold",
  "Dry Cleaning",
  "Steam Ironing",
  "Shoe Cleaning",
  "Home Fabric Care",
  "Express Laundry",
];

export default function OrderContent({ pageHeading = false }) {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get("service");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: SERVICES.includes(requestedService) ? requestedService : SERVICES[0],
    address: "",
    pickupDate: "",
    notes: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submitOrder(event) {
    event.preventDefault();
    setError("");
    setConfirmation(null);
    const message = [
      "Hello Divine Laundry, I’d like to book a pickup.",
      "",
      "Shop: 31/15, IAF Rd, Vinoba nagar, East Tambaram, Tambaram, Tamil Nadu 600059",
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Service: ${form.service}`,
      `Pickup address: ${form.address.trim()}`,
      `Preferred pickup date: ${form.pickupDate || "Not specified"}`,
      `Notes: ${form.notes.trim() || "None"}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/919994264467?text=${encodeURIComponent(message)}`;
    setWhatsAppUrl(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setIsSubmitting(true);
    try {
      const result = await api.createOrder(form);
      setConfirmation(result);
      setForm({
        name: "",
        phone: "",
        service: SERVICES[0],
        address: "",
        pickupDate: "",
        notes: "",
      });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="booking" className="bg-[linear-gradient(135deg,#c6dce2_0%,#dce9ed_52%,#c9dfe5_100%)] px-5 py-12 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-7 max-w-2xl text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#d1e5e7] bg-gradient-to-r from-white to-[#f0f8f8] px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#426b78] shadow-[0_4px_16px_rgba(54,128,139,.08)]">
            <MapPin size={13} /> East Tambaram · Pickup request
          </span>
          {pageHeading ? (
            <h1 className="text-3xl font-bold tracking-tight text-[#09254c] sm:text-5xl">
              Laundry, picked up <span className="font-serif font-normal italic text-[#0786a5]">your way.</span>
            </h1>
          ) : (
            <h2 className="text-3xl font-bold tracking-tight text-[#09254c] sm:text-5xl">
              Laundry, picked up <span className="font-serif font-normal italic text-[#0786a5]">your way.</span>
            </h2>
          )}
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Request a pickup from our East Tambaram shop. Share the collection address and our team will contact you to confirm availability.
          </p>
        </div>

        <div className="grid items-stretch gap-5 lg:grid-cols-[1.08fr_.92fr]">
          <form onSubmit={submitOrder} className="rounded-2xl border border-[#dce7ed] bg-white p-5 shadow-[0_12px_36px_rgba(7,30,61,.07)] sm:p-7">
            {error && <FeedbackMessage type="error">{error}</FeedbackMessage>}
            {error && whatsAppUrl && (
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#e1f4f3] px-4 py-2 text-sm font-bold text-[#116877] transition hover:bg-[#ccebea]"
              >
                <MessageCircle size={16} /> Open the prepared WhatsApp message
              </a>
            )}
            {confirmation && (
              <div role="status" className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                <p className="flex items-center gap-2 font-semibold"><CheckCircle2 size={18} /> {confirmation.message}</p>
                <p className="mt-2">Your request ID is <strong>{confirmation.order.id}</strong>.</p>
                {whatsAppUrl && (
                  <a
                    className="mt-3 flex w-fit items-center gap-2 font-bold text-[#116877] underline underline-offset-4"
                    href={whatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={15} /> Open WhatsApp message
                  </a>
                )}
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <FormField label="Full name" icon={<User size={17} />}>
                <input name="name" autoComplete="name" maxLength={100} required value={form.name} onChange={updateField} placeholder="Your name" />
              </FormField>
              <FormField label="Contact number" icon={<Phone size={17} />}>
                <input name="phone" type="tel" autoComplete="tel" maxLength={30} required value={form.phone} onChange={updateField} placeholder="+91 99942 64467" />
              </FormField>
              <FormField label="Service" className="sm:col-span-2">
                <select name="service" value={form.service} onChange={updateField}>
                  {SERVICES.map((service) => <option key={service}>{service}</option>)}
                </select>
              </FormField>
              <FormField label="Pickup address" icon={<MapPin size={17} />} className="sm:col-span-2">
                <textarea name="address" autoComplete="street-address" rows={3} maxLength={500} required value={form.address} onChange={updateField} placeholder="House / flat, street, area and landmark" />
              </FormField>
              <FormField label="Preferred pickup date (optional)" className="sm:col-span-2">
                <input name="pickupDate" type="date" value={form.pickupDate} onChange={updateField} />
              </FormField>
              <FormField label="Anything we should know? (optional)" className="sm:col-span-2">
                <textarea name="notes" rows={2} maxLength={1000} value={form.notes} onChange={updateField} placeholder="Special garment care, stain notes, or a convenient time" />
              </FormField>
            </div>

            <button type="submit" disabled={isSubmitting} className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl bg-[#092a5a] px-6 py-3.5 font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#0b6383] hover:shadow-lg disabled:cursor-wait disabled:opacity-70">
              {isSubmitting ? <><LoaderCircle className="animate-spin" size={19} /> Saving your request...</> : <><MessageCircle size={18} /> Book via WhatsApp <ArrowRight size={19} /></>}
            </button>
            <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">WhatsApp opens with your pickup details ready to send. Our East Tambaram team will confirm availability and timing.</p>
          </form>

          <aside className="relative min-h-[19rem] overflow-hidden rounded-2xl bg-[#082654] shadow-lg lg:min-h-full">
            <img src="/inside4.jpg" alt="Divine Laundry team ready to care for your clothes" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#041b39]/95 via-[#041b39]/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#8de4ed]">A little more time for you</span>
              <h2 className="mt-3 text-3xl font-semibold">Fabric care with a personal touch.</h2>
              <div className="mt-5 space-y-3 text-sm text-white/85">
                <p><strong className="text-white">Laundry:</strong> typically 48 hours</p>
                <p><strong className="text-white">Steam ironing:</strong> same day, subject to availability</p>
                <p><strong className="text-white">Express:</strong> 24 hours, subject to availability</p>
                <p><strong className="text-white">Hours:</strong> Mon–Sat, 8 AM–8 PM</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function FormField({ label, icon, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#53677b]">{label}</span>
      <div className="flex min-h-11 items-center gap-2.5 rounded-xl border border-[#dce7ed] bg-white px-3.5 transition focus-within:border-[#42b9cb] focus-within:ring-4 focus-within:ring-[#42b9cb]/10">
        {icon && <span className="shrink-0 text-[#087a98]">{icon}</span>}
        <div className="min-w-0 flex-1 [&>input]:w-full [&>input]:bg-transparent [&>input]:py-2.5 [&>input]:text-sm [&>input]:text-[#12243b] [&>input]:outline-none [&>input]:placeholder:text-[#8b9aaa] [&>select]:w-full [&>select]:bg-transparent [&>select]:py-2.5 [&>select]:text-sm [&>select]:text-[#12243b] [&>select]:outline-none [&>textarea]:w-full [&>textarea]:resize-y [&>textarea]:bg-transparent [&>textarea]:py-2.5 [&>textarea]:text-sm [&>textarea]:text-[#12243b] [&>textarea]:outline-none [&>textarea]:placeholder:text-[#8b9aaa]">
          {children}
        </div>
      </div>
    </label>
  );
}

function FeedbackMessage({ type, children }) {
  return (
    <p role="alert" className={`mb-5 rounded-xl border px-4 py-3 text-sm ${
      type === "error" ? "border-red-200 bg-red-50 text-red-800" : "border-emerald-200 bg-emerald-50 text-emerald-800"
    }`}>
      {children}
    </p>
  );
}
