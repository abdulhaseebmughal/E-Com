import { ChevronRight, Lock } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { PageHeader } from "../components/SectionTitle";
import { SmartImage } from "../components/SmartImage";
import { priceFor, productById } from "../data/products";
import { SITE } from "../data/site";
import { cn, formatPrice, isEmail } from "../lib/utils";
import { useStore } from "../store/useStore";
import { COUPON_KEY } from "./Cart";

interface Fields {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  apartment: string;
  city: string;
  region: string;
  zip: string;
  country: string;
  notes: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

const INITIAL: Fields = {
  email: "",
  firstName: "",
  lastName: "",
  phone: "",
  address: "",
  apartment: "",
  city: "",
  region: "",
  zip: "",
  country: "United States",
  notes: "",
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvc: "",
};

const COUNTRIES = ["United States", "United Kingdom", "France", "Italy", "Germany", "Canada", "Australia", "Japan"];

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  className,
  placeholder,
}: {
  id: keyof Fields;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  className?: string;
  placeholder?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn("field", error && "border-coral")}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-[10px] text-coral">
          {error}
        </p>
      )}
    </div>
  );
}

export function Checkout() {
  const cart = useStore((s) => s.cart);
  const clearCart = useStore((s) => s.clearCart);
  const addOrder = useStore((s) => s.addOrder);
  const navigate = useNavigate();

  const [fields, setFields] = useState<Fields>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [payment, setPayment] = useState<"card" | "paypal" | "applepay">("card");
  const [submitting, setSubmitting] = useState(false);

  const lines = cart
    .map((line) => ({ line, product: productById(line.productId) }))
    .filter((x) => x.product);

  const subtotal = lines.reduce(
    (sum, { line, product }) => sum + (product ? priceFor(product, line.size) : 0) * line.qty,
    0
  );

  let coupon = "";
  try {
    coupon = sessionStorage.getItem(COUPON_KEY) ?? "";
  } catch {
    coupon = "";
  }

  const discount = coupon ? subtotal * 0.1 : 0;
  const baseShipping = subtotal >= SITE.freeShippingThreshold ? 0 : 15;
  const shipping =
    shippingMethod === "express" ? 30 : subtotal === 0 ? 0 : baseShipping;
  const total = Math.max(0, subtotal - discount + shipping);

  const set = (key: keyof Fields) => (value: string) =>
    setFields((f) => ({ ...f, [key]: value }));

  const validate = () => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!isEmail(fields.email)) next.email = "Enter a valid email address.";
    if (fields.firstName.trim().length < 2) next.firstName = "Enter your first name.";
    if (fields.lastName.trim().length < 2) next.lastName = "Enter your last name.";
    if (fields.address.trim().length < 4) next.address = "Enter your street address.";
    if (fields.city.trim().length < 2) next.city = "Enter your city.";
    if (fields.zip.trim().length < 3) next.zip = "Enter a valid postal code.";
    if (fields.country.trim().length < 2) next.country = "Select your country.";
    if (payment === "card") {
      const digits = fields.cardNumber.replace(/\s/g, "");
      if (digits.length < 12) next.cardNumber = "Enter a valid card number.";
      if (!/^\d{2}\s*\/\s*\d{2}$/.test(fields.expiry)) next.expiry = "Use MM/YY.";
      if (fields.cvc.trim().length < 3) next.cvc = "Enter the security code.";
      if (fields.cardName.trim().length < 2) next.cardName = "Enter the name on the card.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setSubmitting(true);
    const orderId = `MOD-${Math.floor(100000 + Math.random() * 900000)}`;
    addOrder({
      id: orderId,
      date: new Date().toISOString(),
      email: fields.email,
      total,
      items: lines.map(({ line, product }) => ({
        productId: line.productId,
        name: product?.name ?? line.productId,
        size: line.size,
        color: line.color,
        qty: line.qty,
        price: product ? priceFor(product, line.size) : 0,
      })),
    });
    clearCart();
    try {
      sessionStorage.removeItem(COUPON_KEY);
    } catch {
      /* ignore */
    }
    navigate(`/order-success?order=${orderId}`);
  };

  if (lines.length === 0) {
    return (
      <>
        <PageMeta title="Checkout" />
        <PageHeader
          title="Checkout"
          breadcrumb={[{ label: "Home", to: "/" }, { label: "Checkout" }]}
        />
        <div className="mx-auto max-w-site px-5 pb-24 pt-6">
          <div className="flex flex-col items-center border border-line px-6 py-24 text-center">
            <p className="text-[15px] font-medium">Your bag is empty.</p>
            <p className="mt-2 text-[12px] text-muted">Add a piece to your bag before checking out.</p>
            <Link to="/shop" className="btn-primary mt-6">
              Continue shopping
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageMeta title="Checkout" description="Complete your MODERNO order." />
      <PageHeader
        title="Checkout"
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Cart", to: "/cart" }, { label: "Checkout" }]}
      />

      <form onSubmit={placeOrder} className="mx-auto max-w-site px-5 pb-24 pt-6" noValidate>
        <div className="grid gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <div className="space-y-10">
            <section>
              <h2 className="flex items-baseline gap-3 text-[13px] font-semibold uppercase tracking-label">
                <span className="text-coral">01</span> Contact
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field
                  id="email"
                  label="Your email *"
                  value={fields.email}
                  onChange={set("email")}
                  error={errors.email}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                />
                <Field
                  id="phone"
                  label="Phone (optional)"
                  value={fields.phone}
                  onChange={set("phone")}
                  autoComplete="tel"
                  placeholder="+1 212 000 0000"
                />
              </div>
            </section>

            <section>
              <h2 className="flex items-baseline gap-3 text-[13px] font-semibold uppercase tracking-label">
                <span className="text-coral">02</span> Shipping address
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field id="firstName" label="First name *" value={fields.firstName} onChange={set("firstName")} error={errors.firstName} autoComplete="given-name" />
                <Field id="lastName" label="Last name *" value={fields.lastName} onChange={set("lastName")} error={errors.lastName} autoComplete="family-name" />
                <Field id="address" label="Street address *" value={fields.address} onChange={set("address")} error={errors.address} autoComplete="address-line1" className="sm:col-span-2" />
                <Field id="apartment" label="Apartment, suite (optional)" value={fields.apartment} onChange={set("apartment")} autoComplete="address-line2" className="sm:col-span-2" />
                <Field id="city" label="City *" value={fields.city} onChange={set("city")} error={errors.city} autoComplete="address-level2" />
                <Field id="region" label="State / Region" value={fields.region} onChange={set("region")} autoComplete="address-level1" />
                <Field id="zip" label="Postal code *" value={fields.zip} onChange={set("zip")} error={errors.zip} autoComplete="postal-code" />
                <div>
                  <label htmlFor="country" className="field-label">
                    Country *
                  </label>
                  <select
                    id="country"
                    value={fields.country}
                    onChange={(e) => set("country")(e.target.value)}
                    className="field"
                    autoComplete="country-name"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            <section>
              <h2 className="flex items-baseline gap-3 text-[13px] font-semibold uppercase tracking-label">
                <span className="text-coral">03</span> Shipping method
              </h2>
              <div className="mt-5 space-y-2">
                {[
                  {
                    key: "standard" as const,
                    title: "Standard delivery",
                    time: "3–5 business days",
                    price: baseShipping === 0 ? "Free" : formatPrice(baseShipping),
                  },
                  {
                    key: "express" as const,
                    title: "Express delivery",
                    time: "1–2 business days",
                    price: "$30.00",
                  },
                ].map((option) => (
                  <label
                    key={option.key}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-4 border px-4 py-4 transition-colors",
                      shippingMethod === option.key ? "border-ink" : "border-line hover:border-muted"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        value={option.key}
                        checked={shippingMethod === option.key}
                        onChange={() => setShippingMethod(option.key)}
                        className="h-3.5 w-3.5 accent-ink"
                      />
                      <span>
                        <span className="block text-[12px] font-medium">{option.title}</span>
                        <span className="block text-[10px] uppercase tracking-wide2 text-muted">
                          {option.time}
                        </span>
                      </span>
                    </span>
                    <span className="text-[12px] font-medium">{option.price}</span>
                  </label>
                ))}
              </div>
            </section>

            <section>
              <h2 className="flex items-baseline gap-3 text-[13px] font-semibold uppercase tracking-label">
                <span className="text-coral">04</span> Payment
              </h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { key: "card" as const, label: "Credit card" },
                  { key: "paypal" as const, label: "PayPal" },
                  { key: "applepay" as const, label: "Apple Pay" },
                ].map((option) => (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setPayment(option.key)}
                    aria-pressed={payment === option.key}
                    className={cn(
                      "h-10 border px-5 text-[10px] font-semibold uppercase tracking-label transition-colors",
                      payment === option.key ? "border-ink bg-ink text-white" : "border-line hover:border-ink"
                    )}
                  >
                    {option.label}
                  </button>
                ))}
              </div>

              {payment === "card" ? (
                <div className="mt-5 grid gap-4 border border-line p-5 sm:grid-cols-2">
                  <Field
                    id="cardNumber"
                    label="Card number *"
                    value={fields.cardNumber}
                    onChange={set("cardNumber")}
                    error={errors.cardNumber}
                    placeholder="0000 0000 0000 0000"
                    autoComplete="cc-number"
                    className="sm:col-span-2"
                  />
                  <Field
                    id="expiry"
                    label="Expiry *"
                    value={fields.expiry}
                    onChange={set("expiry")}
                    error={errors.expiry}
                    placeholder="MM/YY"
                    autoComplete="cc-exp"
                  />
                  <Field
                    id="cvc"
                    label="CVC *"
                    value={fields.cvc}
                    onChange={set("cvc")}
                    error={errors.cvc}
                    placeholder="123"
                    autoComplete="cc-csc"
                  />
                  <Field
                    id="cardName"
                    label="Name on card *"
                    value={fields.cardName}
                    onChange={set("cardName")}
                    error={errors.cardName}
                    autoComplete="cc-name"
                    className="sm:col-span-2"
                  />
                  <p className="text-[10px] leading-relaxed text-muted sm:col-span-2">
                    This is a demo checkout — no payment is processed and no card details are stored.
                  </p>
                </div>
              ) : (
                <div className="mt-5 border border-line p-5">
                  <p className="text-[12px] leading-relaxed text-muted">
                    {payment === "paypal"
                      ? "You will be redirected to PayPal to complete payment after placing your order."
                      : "Confirm your order with Apple Pay after reviewing the summary. Demo only — no charge is made."}
                  </p>
                </div>
              )}
            </section>

            <section>
              <h2 className="flex items-baseline gap-3 text-[13px] font-semibold uppercase tracking-label">
                <span className="text-coral">05</span> Order notes
              </h2>
              <label htmlFor="notes" className="sr-only">
                Order notes
              </label>
              <textarea
                id="notes"
                value={fields.notes}
                onChange={(e) => set("notes")(e.target.value)}
                rows={3}
                placeholder="Delivery instructions, gift message, or anything we should know."
                className="mt-4 w-full resize-y border border-line bg-white px-4 py-3 text-[13px] outline-none focus:border-ink"
              />
            </section>
          </div>

          <aside className="h-fit border border-line p-6 lg:sticky lg:top-[136px]">
            <h2 className="text-[12px] font-semibold uppercase tracking-label">Order summary</h2>
            <ul className="mt-5 space-y-4 border-b border-line pb-5">
              {lines.map(({ line, product }) => {
                if (!product) return null;
                return (
                  <li key={`${line.productId}-${line.size}-${line.color ?? ""}`} className="flex gap-3">
                    <div className="relative w-14 shrink-0">
                      <SmartImage
                        src={product.images.front}
                        alt={product.name}
                        wrapperClassName="aspect-[300/465] w-full"
                      />
                      <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[9px] text-white">
                        {line.qty}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11px] font-medium">{product.name}</p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-label text-muted">
                        {line.size}
                        {line.color ? ` / ${line.color}` : ""}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium">
                      {formatPrice(priceFor(product, line.size) * line.qty)}
                    </span>
                  </li>
                );
              })}
            </ul>
            <dl className="mt-4 space-y-3 text-[12px]">
              <div className="flex justify-between">
                <dt className="text-muted">Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Shipping</dt>
                <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-coral">
                  <dt>Discount (MODERNO10)</dt>
                  <dd>−{formatPrice(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between border-t border-line pt-3 text-[15px] font-medium">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
            <button type="submit" disabled={submitting} className="btn-primary mt-6 w-full">
              {submitting ? "Placing order…" : `Place order — ${formatPrice(total)}`}
            </button>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-wide2 text-muted">
              <Lock size={11} strokeWidth={1.5} /> Secure checkout
            </p>
            <Link
              to="/cart"
              className="mt-4 flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-label text-muted hover:text-ink"
            >
              Back to cart <ChevronRight size={11} strokeWidth={1.5} />
            </Link>
          </aside>
        </div>
      </form>
    </>
  );
}
