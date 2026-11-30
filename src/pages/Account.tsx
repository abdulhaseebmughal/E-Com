import { LogOut, MapPin, Package, UserRound } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { PageHeader } from "../components/SectionTitle";
import { SITE } from "../data/site";
import { cn, formatPrice, isEmail } from "../lib/utils";
import { useStore } from "../store/useStore";

type Panel = "orders" | "addresses" | "details";

export function Account() {
  const account = useStore((s) => s.account);
  const orders = useStore((s) => s.orders);
  const login = useStore((s) => s.login);
  const register = useStore((s) => s.register);
  const logout = useStore((s) => s.logout);
  const toast = useStore((s) => s.toast);

  const [mode, setMode] = useState<"login" | "register">("login");
  const [panel, setPanel] = useState<Panel>("orders");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string }>({});

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (mode === "register" && name.trim().length < 2) next.name = "Enter your full name.";
    if (!isEmail(email)) next.email = "Enter a valid email address.";
    if (password.trim().length < 6) next.password = "Use at least 6 characters.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const displayName =
      mode === "register"
        ? name.trim()
        : email
            .split("@")[0]
            .replace(/[._-]+/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
    const user = { name: displayName, email: email.trim() };
    if (mode === "register") register(user);
    else login(user);
    toast(`Welcome${mode === "register" ? "" : " back"}, ${displayName}.`);
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <>
      <PageMeta title="Account" description="Sign in to your MODERNO account." />
      <PageHeader
        title="Account"
        breadcrumb={[{ label: "Home", to: "/" }, { label: "Account" }]}
      />

      <div className="mx-auto max-w-site px-5 pb-24 pt-8">
        {!account ? (
          <div className="mx-auto max-w-[440px]">
            <div className="flex border-b border-line">
              {(["login", "register"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setMode(tab);
                    setErrors({});
                  }}
                  aria-selected={mode === tab}
                  role="tab"
                  className={cn(
                    "flex-1 border-b-2 pb-3 text-[11px] font-semibold uppercase tracking-label transition-colors",
                    mode === tab ? "border-ink text-ink" : "border-transparent text-muted hover:text-ink"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            <form onSubmit={submit} className="mt-8 space-y-5" noValidate>
              {mode === "register" && (
                <div>
                  <label htmlFor="acc-name" className="field-label">
                    Full name *
                  </label>
                  <input
                    id="acc-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    className={cn("field", errors.name && "border-coral")}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <p role="alert" className="mt-1.5 text-[10px] text-coral">{errors.name}</p>}
                </div>
              )}
              <div>
                <label htmlFor="acc-email" className="field-label">
                  Email *
                </label>
                <input
                  id="acc-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  className={cn("field", errors.email && "border-coral")}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p role="alert" className="mt-1.5 text-[10px] text-coral">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="acc-password" className="field-label">
                  Password *
                </label>
                <input
                  id="acc-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  className={cn("field", errors.password && "border-coral")}
                  aria-invalid={Boolean(errors.password)}
                />
                {errors.password && (
                  <p role="alert" className="mt-1.5 text-[10px] text-coral">{errors.password}</p>
                )}
              </div>
              <button type="submit" className="btn-primary w-full">
                {mode === "login" ? "Sign in" : "Create account"}
              </button>
              <p className="text-center text-[10px] leading-relaxed text-muted">
                Demo account — any valid email and a 6+ character password will work. Details are
                stored only in this browser.
              </p>
            </form>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[220px_1fr] lg:gap-16">
            <aside>
              <p className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">Signed in as</p>
              <p className="mt-1 text-[15px] font-medium">{account.name}</p>
              <p className="text-[12px] text-muted">{account.email}</p>

              <nav className="mt-8 border-t border-line" aria-label="Account sections">
                {[
                  { key: "orders" as const, label: "Orders", Icon: Package },
                  { key: "addresses" as const, label: "Addresses", Icon: MapPin },
                  { key: "details" as const, label: "Details", Icon: UserRound },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setPanel(item.key)}
                    aria-current={panel === item.key ? "page" : undefined}
                    className={cn(
                      "flex w-full items-center gap-3 border-b border-line py-3.5 text-left text-[11px] font-semibold uppercase tracking-label transition-colors",
                      panel === item.key ? "text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    <item.Icon size={14} strokeWidth={1.5} />
                    {item.label}
                    {item.key === "orders" && orders.length > 0 && (
                      <span className="ml-auto flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[9px] text-white">
                        {orders.length}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
              <button
                type="button"
                onClick={() => {
                  logout();
                  toast("You have been signed out.");
                }}
                className="mt-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-label text-muted hover:text-coral"
              >
                <LogOut size={13} strokeWidth={1.5} /> Sign out
              </button>
            </aside>

            <section className="min-w-0">
              {panel === "orders" && (
                <div>
                  <h2 className="text-[12px] font-semibold uppercase tracking-label">Order history</h2>
                  {orders.length === 0 ? (
                    <div className="mt-5 border border-line px-6 py-16 text-center">
                      <p className="text-[13px] font-medium">No orders yet.</p>
                      <p className="mt-2 text-[12px] text-muted">
                        When you place an order, its details will appear here.
                      </p>
                      <Link to="/shop" className="btn-secondary mt-6">
                        Start shopping
                      </Link>
                    </div>
                  ) : (
                    <ul className="mt-5 space-y-4">
                      {orders.map((order) => (
                        <li key={order.id} className="border border-line">
                          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-panel px-5 py-3">
                            <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-[10px] uppercase tracking-wide2">
                              <span>
                                <span className="text-muted">Order </span>
                                {order.id}
                              </span>
                              <span>
                                <span className="text-muted">Placed </span>
                                {new Date(order.date).toLocaleDateString("en-US", {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                })}
                              </span>
                              <span className="text-coral">Processing</span>
                            </div>
                            <span className="text-[12px] font-medium">{formatPrice(order.total)}</span>
                          </div>
                          <ul className="divide-y divide-line px-5">
                            {order.items.map((item) => (
                              <li
                                key={`${order.id}-${item.productId}-${item.size}-${item.color ?? ""}`}
                                className="flex flex-wrap justify-between gap-2 py-3 text-[12px]"
                              >
                                <span>
                                  {item.name}{" "}
                                  <span className="text-muted">
                                    ({item.size}
                                    {item.color ? ` / ${item.color}` : ""}) × {item.qty}
                                  </span>
                                </span>
                                <span>{formatPrice(item.price * item.qty)}</span>
                              </li>
                            ))}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {panel === "addresses" && (
                <div>
                  <h2 className="text-[12px] font-semibold uppercase tracking-label">Saved addresses</h2>
                  <div className="mt-5 max-w-[440px] border border-line p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-wide2 text-coral">
                        Default shipping
                      </span>
                      <span className="text-[10px] uppercase tracking-wide2 text-muted">Home</span>
                    </div>
                    <p className="mt-3 text-[12px] font-medium">{account.name}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted">
                      {SITE.contactAddress}
                      <br />
                      {SITE.phones[0]}
                    </p>
                    <button type="button" className="btn-secondary mt-5 h-9 px-4 text-[10px]">
                      Edit address
                    </button>
                  </div>
                  <p className="mt-4 max-w-[440px] text-[10px] leading-relaxed text-muted">
                    Address editing is disabled in this demo storefront.
                  </p>
                </div>
              )}

              {panel === "details" && (
                <div>
                  <h2 className="text-[12px] font-semibold uppercase tracking-label">Account details</h2>
                  <dl className="mt-5 max-w-[520px] divide-y divide-line border-y border-line">
                    <div className="flex flex-wrap items-center justify-between gap-2 py-4">
                      <dt className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">
                        Full name
                      </dt>
                      <dd className="text-[12px]">{account.name}</dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 py-4">
                      <dt className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">
                        Email
                      </dt>
                      <dd className="text-[12px]">{account.email}</dd>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 py-4">
                      <dt className="text-[10px] font-semibold uppercase tracking-wide2 text-muted">
                        Password
                      </dt>
                      <dd className="text-[12px] text-muted">••••••••</dd>
                    </div>
                  </dl>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <Link to="/wishlist" className="btn-secondary">
                      View wishlist
                    </Link>
                    <Link to="/track-order" className="btn-secondary">
                      Track an order
                    </Link>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </>
  );
}
