import { Check, Package } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { PageHeader } from "../components/SectionTitle";
import { formatPrice } from "../lib/utils";
import { useStore } from "../store/useStore";

export function OrderSuccess() {
  const [params] = useSearchParams();
  const orders = useStore((s) => s.orders);
  const requested = params.get("order");
  const order = orders.find((o) => o.id === requested) ?? orders[0];

  return (
    <>
      <PageMeta title="Order Confirmed" description="Thank you for your MODERNO order." />
      <PageHeader
        title="Thank you"
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Order confirmed" }]}
      />
      <div className="mx-auto max-w-[760px] px-5 pb-24 pt-8">
        <div className="border border-line px-6 py-14 text-center md:px-12">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-ink">
            <Check size={26} strokeWidth={1.5} />
          </span>
          <h2 className="mt-7 text-[24px] font-medium leading-tight md:text-[30px]">
            Your order is confirmed.
          </h2>
          <p className="mx-auto mt-3 max-w-[460px] text-[12px] leading-relaxed text-muted">
            Thank you for shopping with MODERNO. A confirmation has been sent to your email and our
            atelier will prepare your pieces with care.
          </p>

          <dl className="mx-auto mt-9 grid max-w-[460px] grid-cols-2 gap-px border border-line bg-line text-left">
            <div className="bg-white px-5 py-4">
              <dt className="text-[9px] font-semibold uppercase tracking-wide2 text-muted">Order number</dt>
              <dd className="mt-1 text-[13px] font-medium">{order?.id ?? requested ?? "MOD-000000"}</dd>
            </div>
            <div className="bg-white px-5 py-4">
              <dt className="text-[9px] font-semibold uppercase tracking-wide2 text-muted">Total</dt>
              <dd className="mt-1 text-[13px] font-medium">
                {order ? formatPrice(order.total) : "—"}
              </dd>
            </div>
          </dl>

          {order && (
            <div className="mx-auto mt-6 max-w-[460px] border-t border-line pt-5 text-left">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wide2 text-muted">
                <Package size={13} strokeWidth={1.5} /> {order.items.length} item
                {order.items.length === 1 ? "" : "s"} in this order
              </p>
              <ul className="mt-3 space-y-2">
                {order.items.map((item) => (
                  <li key={`${item.productId}-${item.size}`} className="flex justify-between gap-4 text-[12px]">
                    <span className="truncate">
                      {item.name}{" "}
                      <span className="text-muted">
                        ({item.size}{item.color ? ` / ${item.color}` : ""}) × {item.qty}
                      </span>
                    </span>
                    <span className="shrink-0">{formatPrice(item.price * item.qty)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-9 flex flex-col justify-center gap-2 sm:flex-row">
            <Link to="/shop" className="btn-primary">
              Continue shopping
            </Link>
            <Link to="/track-order" className="btn-secondary">
              Track order
            </Link>
          </div>

          <p className="mt-8 text-[10px] uppercase tracking-wide2 text-muted">
            Questions? Contact our advisors at{" "}
            <Link to="/contacts" className="text-ink underline underline-offset-4">
              customer service
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
