export const SITE = {
  brandName: "MODERNO",
  logo: "/assets/ricky-1723893050.svg",
  announcement: "BEST SPECIAL OFFERS 40% OFF",
  tagline: "Luxury fashion, considered.",
  contactAddress: "725 5th Ave New York NY 10022 USA",
  footerAddress: "283 N. Glenwood Street Levittown NY",
  phones: ["712 339 9294", "712 339 9295"],
  email: "info@moderno-theme.com",
  workingHours: "Mon to Fri: 10:00 to 18:00",
  footerHours: "Monday to Friday: 10:00 to 6:00 PM",
  socials: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    x: "https://x.com/",
    youtube: "https://www.youtube.com/",
    whatsapp: "https://wa.me/17123399294",
  },
  freeShippingThreshold: 500,
  copyrightYear: new Date().getFullYear(),
} as const;

export type NavLink = { label: string; to: string };

export const NAV: { label: string; to: string; children?: NavLink[]; mega?: boolean }[] = [
  {
    label: "HOMES",
    to: "/",
    children: [
      { label: "Home Fashion", to: "/" },
      { label: "New Arrivals", to: "/shop?sort=newest" },
      { label: "Big Sales", to: "/shop?sale=true" },
    ],
  },
  {
    label: "SHOP",
    to: "/shop",
    children: [
      { label: "Shop Sidebar", to: "/shop" },
      { label: "Shop Categories", to: "/categories" },
      { label: "Brands", to: "/brands" },
      { label: "Women", to: "/shop?category=women" },
      { label: "Men", to: "/shop?category=men" },
      { label: "Kids", to: "/shop?category=kids" },
      { label: "Accessories", to: "/shop?category=accessories" },
      { label: "Sale", to: "/shop?sale=true" },
      { label: "New Arrivals", to: "/shop?sort=newest" },
    ],
  },
  {
    label: "BLOG",
    to: "/blog",
    children: [
      { label: "All Stories", to: "/blog" },
      { label: "Summer Collections", to: "/blog/summer-collections" },
      { label: "Best Gifts for Holidays", to: "/blog/best-gifts-for-holidays" },
    ],
  },
  {
    label: "PAGES",
    to: "/about",
    children: [
      { label: "About us", to: "/about" },
      { label: "FAQ", to: "/faq" },
      { label: "Shipping", to: "/shipping" },
      { label: "Returns", to: "/returns" },
      { label: "Careers", to: "/careers" },
      { label: "Terms & Conditions", to: "/terms" },
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Track Order", to: "/track-order" },
    ],
  },
  { label: "MEGA", to: "/shop", mega: true },
  { label: "CONTACTS", to: "/contacts" },
];

export const MEGA_MENU: { title: string; to: string; links: NavLink[] }[] = [
  {
    title: "Women",
    to: "/shop?category=women",
    links: [
      { label: "Dresses", to: "/shop?category=women" },
      { label: "Tops", to: "/shop?category=women" },
      { label: "Denim", to: "/shop?category=women" },
      { label: "Activewear", to: "/shop?category=women" },
    ],
  },
  {
    title: "Men",
    to: "/shop?category=men",
    links: [
      { label: "Tailoring", to: "/shop?category=men" },
      { label: "Shirts", to: "/shop?category=men" },
      { label: "Knitwear", to: "/shop?category=men" },
      { label: "Outerwear", to: "/shop?category=men" },
    ],
  },
  {
    title: "Kids",
    to: "/shop?category=kids",
    links: [
      { label: "Dresses", to: "/shop?category=kids" },
      { label: "Tees", to: "/shop?category=kids" },
      { label: "Hoodies", to: "/shop?category=kids" },
      { label: "Sneakers", to: "/shop?category=kids" },
    ],
  },
  {
    title: "Accessories",
    to: "/shop?category=accessories",
    links: [
      { label: "Bags", to: "/shop?category=accessories" },
      { label: "Shoes", to: "/shop?category=accessories" },
      { label: "Jewelry", to: "/shop?category=accessories" },
      { label: "Sunglasses", to: "/shop?category=accessories" },
    ],
  },
];

export const CATEGORIES = [
  { key: "women", label: "WOMEN", description: "Ready-to-wear with an editorial edge." },
  { key: "men", label: "MEN", description: "Modern tailoring, softened for every day." },
  { key: "kids", label: "KIDS", description: "Considered pieces for smaller wardrobes." },
  { key: "accessories", label: "ACCESSORIES", description: "The finishing note to every look." },
] as const;

export const FOOTER_LINKS: NavLink[] = [
  { label: "SHOP", to: "/shop" },
  { label: "FAQ", to: "/faq" },
  { label: "SHIPPING", to: "/shipping" },
  { label: "RETURNS", to: "/returns" },
  { label: "CAREERS", to: "/careers" },
  { label: "TERMS & CONDITIONS", to: "/terms" },
  { label: "PRIVACY POLICY", to: "/privacy" },
];
