import { Instagram, Youtube } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FOOTER_LINKS, SITE } from "../data/site";
import { cn, isEmail } from "../lib/utils";
import { useStore } from "../store/useStore";

const FacebookIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M14 9h3V5.5h-2.5C12 5.5 10.5 7.2 10.5 9.5V12H8v3.5h2.5V21H14v-5.5h3L17.5 12H14V9.8c0-.5.2-.8.9-.8Z" strokeLinejoin="round" />
  </svg>
);

const XIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M4 4l16 16M20 4L4 20" />
  </svg>
);

const WhatsAppIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M20 11.8a8 8 0 0 1-11.9 7L4 20l1.3-3.9A8 8 0 1 1 20 11.8Z" strokeLinejoin="round" />
    <path d="M9 8.5c.4 2.7 2.3 4.7 5 5.2M9.2 8.4l1.3-.2" />
  </svg>
);

export const SOCIALS = {
  facebook: { Icon: FacebookIcon, label: "Facebook", href: SITE.socials.facebook },
  instagram: { Icon: Instagram, label: "Instagram", href: SITE.socials.instagram },
  x: { Icon: XIcon, label: "X", href: SITE.socials.x },
  youtube: { Icon: Youtube, label: "YouTube", href: SITE.socials.youtube },
  whatsapp: { Icon: WhatsAppIcon, label: "WhatsApp", href: SITE.socials.whatsapp },
};

/**
 * Accepted Pakistani payment services and banks. Shown as brand coloured wordmark tiles;
 * to use official logo files instead, add an `image` to an entry and render it here.
 */
const PAKISTANI_PAYMENTS: { name: string; label: string; bg: string; fg: string; className?: string }[] = [
  { name: "Easypaisa", label: "easypaisa", bg: "#3fae49", fg: "#ffffff", className: "lowercase" },
  { name: "JazzCash", label: "JazzCash", bg: "#ffcb05", fg: "#c8102e" },
  { name: "Meezan Bank", label: "Meezan Bank", bg: "#6f2c91", fg: "#ffffff" },
  { name: "Bank Al Habib", label: "Bank Al Habib", bg: "#00693e", fg: "#ffffff" },
  { name: "HBL", label: "HBL", bg: "#00856f", fg: "#ffffff", className: "tracking-[0.08em]" },
  { name: "UBL", label: "UBL", bg: "#0067b1", fg: "#ffffff", className: "tracking-[0.08em]" },
  { name: "Bank Alfalah", label: "Bank Alfalah", bg: "#e31b23", fg: "#ffffff" },
  { name: "MCB", label: "MCB", bg: "#00843d", fg: "#ffffff", className: "tracking-[0.08em]" },
];

export function PaymentBadges() {
  return (
    <ul
      aria-label={`Accepted payments ${PAKISTANI_PAYMENTS.map((p) => p.name).join(" ")}`}
      className="flex max-w-[360px] flex-wrap gap-1.5"
    >
      {PAKISTANI_PAYMENTS.map((p) => (
        <li
          key={p.name}
          title={p.name}
          className={cn(
            "flex h-6 items-center rounded-[3px] px-2 text-[10px] font-extrabold leading-none",
            p.className
          )}
          style={{ backgroundColor: p.bg, color: p.fg }}
        >
          {p.label}
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const toast = useStore((s) => s.toast);

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setEmail("");
    toast("You are subscribed. Your 10% code is on its way.");
  };

  const contactRows = [
    { label: "Phone", value: SITE.phones[0], href: `tel:+${SITE.phones[0].replace(/\D/g, "")}` },
    { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { label: "Address", value: SITE.footerAddress },
  ];

  return (
    <footer className="bg-night text-white">
      <div className="mx-auto max-w-site px-5 pb-10 pt-14 sm:px-8 md:pt-16 lg:px-[70px] lg:pb-14 lg:pt-[70px]">
        <div className="grid gap-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3 lg:gap-x-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <h2 className="max-w-[360px] text-[14px] font-semibold uppercase leading-[1.4] md:text-[15px]">
              Sign up to get 10% off your first order and stay up to date on the latest product
              releases, special offers and news
            </h2>
            <form onSubmit={subscribe} className="mt-6 max-w-[360px]" noValidate>
              <label htmlFor="newsletter-email" className="sr-only">
                Your email
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email *"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "newsletter-error" : undefined}
                className="h-11 w-full border border-white/25 bg-transparent px-4 text-[14px] text-white placeholder:text-white/50 focus:border-white focus:outline-none"
              />
              {error && (
                <p id="newsletter-error" role="alert" className="mt-2 text-[13px] text-coral">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="mt-3 h-10 bg-[#444] px-6 text-[13px] font-semibold uppercase tracking-[0.02em] text-white transition-colors duration-300 hover:bg-white hover:text-ink"
              >
                Subscribe
              </button>
            </form>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="space-y-5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-[13px] font-semibold uppercase tracking-[0.02em] text-white transition-colors duration-300 hover:text-coral"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="max-w-[380px] text-[14px] leading-[1.8] text-white/50">
              If you have any questions regarding your order, products or our service, please
              contact our customer service.
            </p>
            <ul className="mt-6 space-y-4 text-[13px] font-semibold uppercase tracking-[0.02em]">
              <li>{SITE.footerHours}</li>
              {contactRows.map((row) => (
                <li key={row.label} className="break-words">
                  <span className="font-normal text-white/45">{row.label}: </span>
                  {row.href ? (
                    <a href={row.href} className="transition-colors duration-300 hover:text-coral">
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center gap-8 sm:items-start lg:mt-20 lg:grid lg:grid-cols-3 lg:items-center lg:gap-x-12">
          <PaymentBadges />
          <p className="order-last text-center text-[13px] text-white/45 sm:text-left lg:order-none">
            © {SITE.copyrightYear} <span className="capitalize">{SITE.brandName.toLowerCase()}</span>{" "}
            Theme. All Rights Reserved.
          </p>
          <ul className="flex items-center" aria-label="Social media">
            {(["facebook", "instagram", "x", "youtube"] as const).map((key, i) => {
              const { Icon, label, href } = SOCIALS[key];
              return (
                <li key={key} className={cn(i > 0 && "-ml-px")}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="relative flex h-[54px] w-[54px] items-center justify-center border border-white/20 transition-colors duration-300 hover:z-10 hover:border-white hover:bg-white hover:text-ink"
                  >
                    <Icon size={18} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </footer>
  );
}
