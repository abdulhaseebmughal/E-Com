export const cn = (...classes: Array<string | false | null | undefined>) =>
  classes.filter(Boolean).join(" ");

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
  // No thousands separator: prices render without commas.
  useGrouping: false,
});

export const formatPrice = (value: number) => usd.format(value);

export const formatPriceRange = (price: number, priceMax?: number) =>
  priceMax && priceMax > price
    ? `${formatPrice(price)} to ${formatPrice(priceMax)}`
    : formatPrice(price);

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export const scrollToTop = () =>
  window.scrollTo({ top: 0, behavior: "auto" });

export const isEmail = (value: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
