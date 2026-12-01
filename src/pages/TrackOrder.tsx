import { Check, Package, Truck } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { PageHeader } from "../components/SectionTitle";
import { cn, isEmail } from "../lib/utils";
import { useStore } from "../store/useStore";

export function TrackOrder() {
  const orders = useStore((s) => s.orders);
  const [orderNo, setOrderNo] = useState(orders[0]?.id ?? "");
  const [email, setEmail] = useState(orders[0]?.email ?? "");
  const [errors, setErrors] = useState<{ orderNo?: string; email?: string }>({});
  const [result, setResult] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (orderNo.trim().length < 4) next.orderNo = "Enter your order number for example OSH123456.";
    if (!isEmail(email)) next.email = "Enter the email used for the order.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setResult(true);
  };

  const steps = [
    { label: "Order confirmed", detail: "We have received your order.", Icon: Check, done: true },
    { label: "Preparing your order", detail: "Our atelier is packing your pieces.", Icon: Package, done: true },
    { label: "In transit", detail: "Your parcel is with our courier.", Icon: Truck, done: false },
    { label: "Delivered", detail: "Estimated arrival: 3 to 5 business days.", Icon: Check, done: false },
  ];

  return (
    <>
      <PageMeta title="Track Order" description="Follow the progress of your OSHALLO order." />
      <PageHeader
        title="Track order"
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Track order" }]}
      />

      <div className="mx-auto max-w-[760px] px-5 pb-24 pt-6">
        <p className="max-w-[520px] text-[13px] leading-relaxed text-muted">
          Enter the order number from your confirmation email along with the email address used at
          checkout. Parcels usually update within 24 hours of dispatch.
        </p>

        <form onSubmit={submit} className="mt-8 grid gap-4 border border-line p-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end" noValidate>
          <div>
            <label htmlFor="order-number" className="field-label">
              Order number
            </label>
            <input
              id="order-number"
              value={orderNo}
              onChange={(e) => setOrderNo(e.target.value)}
              placeholder="OSH123456"
              aria-invalid={Boolean(errors.orderNo)}
              className={cn("field h-11", errors.orderNo && "border-coral")}
            />
            {errors.orderNo && <p role="alert" className="mt-1.5 text-[10px] text-coral">{errors.orderNo}</p>}
          </div>
          <div>
            <label htmlFor="track-email" className="field-label">
              Email
            </label>
            <input
              id="track-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
              className={cn("field h-11", errors.email && "border-coral")}
            />
            {errors.email && <p role="alert" className="mt-1.5 text-[10px] text-coral">{errors.email}</p>}
          </div>
          <button type="submit" className="btn-primary h-11">
            Track order
          </button>
        </form>
        <p className="mt-3 text-[10px] uppercase tracking-wide2 text-muted">
          Demo store tracking works with any order number and valid email.
        </p>

        {result && (
          <section className="mt-10 border border-line p-6 md:p-8" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">Order</p>
                <p className="mt-1 text-[15px] font-medium">{orderNo.trim().toUpperCase()}</p>
              </div>
              <span className="border border-ink px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wide2">
                Processing
              </span>
            </div>
            <ol className="mt-6 space-y-0">
              {steps.map((step, i) => (
                <li key={step.label} className="relative flex gap-4 pb-8 last:pb-0">
                  {i < steps.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-[15px] top-8 h-[calc(100%-24px)] w-px",
                        step.done ? "bg-ink" : "bg-line"
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                      step.done ? "border-ink bg-ink text-white" : "border-line bg-white text-muted"
                    )}
                  >
                    <step.Icon size={14} strokeWidth={1.5} />
                  </span>
                  <div className="pt-1">
                    <p className={cn("text-[12px] font-medium", !step.done && "text-muted")}>
                      {step.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted">{step.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-5">
              <Link to="/account" className="btn-secondary h-9 px-4 text-[10px]">
                View orders
              </Link>
              <Link to="/contacts" className="btn-secondary h-9 px-4 text-[10px]">
                Need help?
              </Link>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
