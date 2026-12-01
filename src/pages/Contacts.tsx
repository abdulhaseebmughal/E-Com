import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { SOCIALS } from "../components/Footer";
import { PageMeta } from "../components/PageMeta";
import { Breadcrumb } from "../components/SectionTitle";
import { SITE } from "../data/site";
import { cn, isEmail } from "../lib/utils";
import { useStore } from "../store/useStore";

const contactHeading = "text-[20px] font-medium uppercase leading-none";
const contactRow = "flex items-center gap-3 text-[14px] text-muted";

const SOCIAL_ORDER = ["facebook", "instagram", "whatsapp", "youtube"] as const;

export function Contacts() {
  const toast = useStore((s) => s.toast);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name.";
    if (!isEmail(form.email)) next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) next.message = "Please write at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setForm({ name: "", email: "", message: "" });
    setSent(true);
    toast("Thank you. Your message is on its way.");
  };

  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.contactAddress)}&output=embed`;

  return (
    <>
      <PageMeta title="Contacts" description={`Contact ${SITE.brandName} address phone email and opening hours.`} />

      <div className="border-b border-line">
        <div className="flex h-11 items-center justify-center px-5">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Contacts" }]} />
        </div>
      </div>
      <div className="border-b border-line">
        <div className="px-5 py-8 text-center md:py-[34px]">
          <h1 className="text-[26px] font-medium uppercase leading-none tracking-[-0.01em]">Contacts</h1>
        </div>
      </div>

      <div className="mx-auto max-w-[1170px] px-5 py-12 md:py-[60px]">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-[70px]">
          <form onSubmit={submit} noValidate>
            <h2 className={contactHeading}>Send your question</h2>

            <div className="mt-9 space-y-4">
              <div>
                <label htmlFor="contact-name" className="field-label">
                  Your name
                </label>
                <input
                  id="contact-name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  className={cn("field", errors.name && "border-ink")}
                />
                {errors.name && <p role="alert" className="mt-1.5 text-[10px] text-ink">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="contact-email" className="field-label">
                  Your email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  className={cn("field", errors.email && "border-ink")}
                />
                {errors.email && <p role="alert" className="mt-1.5 text-[10px] text-ink">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="contact-message" className="field-label">
                  Your message
                </label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  rows={6}
                  aria-invalid={Boolean(errors.message)}
                  className={cn(
                    "w-full resize-y border border-line bg-white px-4 py-3 text-[13px] outline-none transition-colors focus:border-ink",
                    errors.message && "border-ink"
                  )}
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-[10px] text-ink">{errors.message}</p>
                )}
              </div>
              <button type="submit" className="btn-secondary h-12 w-full">
                Send
              </button>
              {sent && (
                <p className="text-[11px] text-muted" role="status">
                  Your message was received. We will be in touch shortly.
                </p>
              )}
            </div>
          </form>

          <div className="space-y-7">
            <div>
              <h2 className={contactHeading}>Address</h2>
              <div className="mt-3 space-y-3">
                {SITE.addresses.map((address) => (
                  <p key={address} className={contactRow}>
                    <MapPin size={15} strokeWidth={1.5} className="shrink-0 text-coral" aria-hidden="true" />
                    {address}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h2 className={contactHeading}>Phones</h2>
              <div className="mt-3 space-y-3">
                {SITE.phones.map((phone) => (
                  <p key={phone} className={contactRow}>
                    <Phone size={15} strokeWidth={1.5} className="text-coral" aria-hidden="true" />
                    <a href={`tel:+${phone.replace(/\D/g, "")}`} className="transition-colors duration-300 hover:text-ink">
                      {phone}
                    </a>
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h2 className={contactHeading}>Email</h2>
              <p className={`${contactRow} mt-3`}>
                <Mail size={15} strokeWidth={1.5} className="text-coral" aria-hidden="true" />
                <a href={`mailto:${SITE.email}`} className="transition-colors duration-300 hover:text-ink">
                  {SITE.email}
                </a>
              </p>
            </div>

            <div>
              <h2 className={contactHeading}>Working hours</h2>
              <p className={`${contactRow} mt-3`}>
                <Clock size={15} strokeWidth={1.5} className="text-coral" aria-hidden="true" />
                {SITE.workingHours}
              </p>
            </div>

            <div>
              <h2 className={contactHeading}>Follow us</h2>
              <div className="mt-3 flex gap-5">
                {SOCIAL_ORDER.map((key) => {
                  const { Icon, label, href } = SOCIALS[key];
                  return (
                    <a
                      key={key}
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={label}
                      className="flex h-6 w-6 items-center justify-center text-ink transition-opacity duration-300 hover:opacity-60"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1170px] px-5 pb-[60px]">
        <iframe
          title={`Map showing ${SITE.brandName} at ${SITE.contactAddress}`}
          src={mapSrc}
          className="h-[430px] w-full border border-ink"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </>
  );
}
