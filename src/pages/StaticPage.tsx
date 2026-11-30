import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { PageHeader } from "../components/SectionTitle";
import { CAREERS } from "../data/content";
import { SITE } from "../data/site";

type Kind = "shipping" | "returns" | "careers" | "terms" | "privacy";

interface Section {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface PageContent {
  title: string;
  intro: string;
  sections: Section[];
}

const PAGES: Record<Kind, PageContent> = {
  shipping: {
    title: "Shipping",
    intro:
      "Every order is packed by hand in our signature black box. Standard delivery is complimentary on orders over $500.",
    sections: [
      {
        heading: "Delivery options",
        bullets: [
          "Standard delivery — 3–5 business days. $15, free on orders over $500.",
          "Express delivery — 1–2 business days. $30.",
          "Same-day Manhattan delivery — available on request for orders placed before 12:00 PM.",
        ],
      },
      {
        heading: "Processing times",
        paragraphs: [
          "Orders placed before 2:00 PM on a business day are dispatched the same day. Orders placed after 2:00 PM, at weekends or on public holidays are dispatched on the next business day.",
          "During seasonal launches and sale periods, processing may take up to two additional business days. We will notify you if your order is affected.",
        ],
      },
      {
        heading: "International delivery",
        paragraphs: [
          "We ship to more than 60 countries. International orders usually arrive within 5–10 business days. Duties and taxes are calculated at checkout for supported destinations; where they are not, the recipient is responsible for any import charges.",
        ],
      },
      {
        heading: "Tracking your order",
        paragraphs: [
          "A tracking link is emailed as soon as your parcel leaves our studio. You can also follow its progress from your account or on the track order page.",
        ],
      },
    ],
  },
  returns: {
    title: "Returns",
    intro:
      "If a piece is not right, you have 30 days from delivery to return it for a full refund. Returns are simple, and exchanges are always free.",
    sections: [
      {
        heading: "The 30-day policy",
        paragraphs: [
          "Unworn pieces in their original packaging, with all tags attached, can be returned within 30 days of delivery. Beauty, lingerie and earrings are final sale for hygiene reasons unless faulty.",
        ],
      },
      {
        heading: "How to return",
        bullets: [
          "Start a return from your account or contact our advisors with your order number.",
          "Print the prepaid label we send you and attach it to the original box.",
          "Book a collection with our courier or drop the parcel at the nearest access point.",
          "Keep your proof of postage until the refund is complete.",
        ],
      },
      {
        heading: "Refunds",
        paragraphs: [
          "Refunds are issued to the original payment method within 5–7 business days of your return arriving at our studio. Shipping charges are refunded only if the item was faulty or incorrect.",
        ],
      },
      {
        heading: "Exchanges",
        paragraphs: [
          "Exchanges for a different size are free. Contact our advisors and we will reserve your new size while your return travels back to us.",
        ],
      },
    ],
  },
  careers: {
    title: "Careers",
    intro:
      "We are a small team of makers, stylists and advisors who care deeply about craft. If that sounds like you, we would love to hear from you.",
    sections: [
      {
        heading: "Working at MODERNO",
        paragraphs: [
          "We hire slowly and invest in the people who join us. Everyone works closely with the collection, whether they are cutting a pattern, styling a shoot or advising a client.",
          "Our studio is in New York, with flexible hybrid arrangements for office-based roles. We offer competitive pay, generous product allowance and a genuine commitment to development.",
        ],
      },
      {
        heading: "How we hire",
        paragraphs: [
          "Every application is read by a person, not a filter. We usually run two conversations and a paid trial project. We always give feedback, whatever the outcome.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro:
      "These terms govern your use of the MODERNO storefront and the purchase of products from us. By placing an order you agree to them.",
    sections: [
      {
        heading: "Orders and acceptance",
        paragraphs: [
          "An order is an offer to purchase. A contract is formed only when we confirm dispatch by email. We may decline an order where a product is unavailable, the price is incorrect or fraud is suspected.",
        ],
      },
      {
        heading: "Pricing and payment",
        paragraphs: [
          "Prices are shown in US dollars and include applicable sales tax where required. Payment is taken at the time of order. If an error in pricing is discovered before dispatch, we will contact you before proceeding.",
        ],
      },
      {
        heading: "Shipping, returns and risk",
        paragraphs: [
          "Delivery estimates are not guaranteed. Risk in the products passes to you on delivery. Returns are governed by our Returns policy, which forms part of these terms.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "All content on this site — including photography, copy and the MODERNO name — is owned by us or our licensors and may not be reproduced without written permission.",
        ],
      },
      {
        heading: "Liability and governing law",
        paragraphs: [
          "Nothing in these terms limits liability that cannot be limited by law. Subject to that, our liability is limited to the value of the products you purchased. These terms are governed by the laws of the State of New York.",
        ],
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro:
      "We collect only the information needed to fulfil your order and improve your experience. We never sell your personal data.",
    sections: [
      {
        heading: "Information we collect",
        paragraphs: [
          "We collect the details you provide when you place an order, create an account, contact us or subscribe to our newsletter: your name, contact details, delivery address and order history. Payment card details are processed by our payment provider and never stored by us.",
        ],
      },
      {
        heading: "How we use your information",
        bullets: [
          "To process, deliver and support your orders.",
          "To respond to enquiries and manage returns.",
          "To send marketing communications where you have opted in.",
          "To keep the site secure and understand how it is used.",
        ],
      },
      {
        heading: "Sharing",
        paragraphs: [
          "We share data only with partners who help us operate the store — delivery couriers, payment processors and analytics providers — and only as necessary. They are contractually required to protect it.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: [
          "We use essential cookies to keep your bag and wishlist working, and optional analytics cookies to improve the store. You can clear or block cookies in your browser at any time.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You may request access to, correction of, or deletion of your personal data at any time by contacting our advisors. You can unsubscribe from marketing using the link in every email.",
        ],
      },
    ],
  },
};

export function StaticPage({ kind }: { kind: Kind }) {
  const page = PAGES[kind];

  return (
    <>
      <PageMeta title={page.title} description={page.intro} />
      <PageHeader
        title={page.title}
        breadcrumb={[{ label: "Home", to: "/" }, { label: page.title }]}
      />

      <article className="mx-auto max-w-copy px-5 pb-24 pt-6">
        <p className="max-w-[620px] text-[13px] leading-[1.9] text-muted">{page.intro}</p>

        <div className="mt-10 space-y-9">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-[11px] font-semibold uppercase tracking-wide2">{section.heading}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="mt-3 text-[13px] leading-[1.9] text-muted">
                  {p}
                </p>
              ))}
              {section.bullets && (
                <ul className="mt-3 list-disc space-y-2 pl-5 text-[13px] leading-[1.9] text-muted">
                  {section.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {kind === "careers" && (
          <section className="mt-12">
            <h2 className="text-[11px] font-semibold uppercase tracking-wide2">Open positions</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {CAREERS.map((role) => (
                <li key={role.title} className="flex flex-wrap items-start justify-between gap-4 py-6">
                  <div className="max-w-[460px]">
                    <h3 className="text-[14px] font-medium">{role.title}</h3>
                    <p className="mt-1 text-[10px] uppercase tracking-wide2 text-muted">
                      {role.location} · {role.type}
                    </p>
                    <p className="mt-2 text-[12px] leading-relaxed text-muted">{role.description}</p>
                  </div>
                  <a
                    href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                    className="btn-secondary h-9 shrink-0 px-4 text-[10px]"
                  >
                    Apply now <ArrowUpRight size={12} strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-12 border-t border-line pt-6 text-[11px] leading-relaxed text-muted">
          Last updated: March 2023. Questions?{" "}
          <Link to="/contacts" className="text-ink underline underline-offset-4 hover:text-coral">
            Contact our advisors
          </Link>
          .
        </div>
      </article>
    </>
  );
}
