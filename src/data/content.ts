import { ASSETS } from "./assets";

export const REVIEWS = [
  {
    quote:
      "I am a regular at this fashion shop - their stylish clothes and accessories always keep me ahead of the trend.",
    name: "Madelyn George",
    publication: "Elle",
    avatar: ASSETS.reviewsAvatars[0],
  },
  {
    quote:
      "The fashion shop has a diverse range of sizes and styles, which is great for all body types and tastes.",
    name: "Katrin McWell",
    publication: "Forbes",
    avatar: ASSETS.reviewsAvatars[1],
  },
  {
    quote:
      "Beautiful pieces, honest sizing and fast delivery. Every order arrives wrapped like a gift and fits perfectly.",
    name: "Monica Johns",
    publication: "Cosmopolitan",
    avatar: ASSETS.reviewsAvatars[2],
  },
];

export const BRAND_WORDMARKS: { label: string; to: string; className: string; sub?: string }[] = [
  { label: "PRADA", to: "/shop?brand=Prada", className: "font-serif font-bold tracking-[0.12em] text-[17px] md:text-[21px]" },
  { label: "BURBERRY", to: "/shop?brand=Burberry", className: "font-bold tracking-[0.02em] text-[15px] md:text-[18px]" },
  { label: "DOLCE & GABBANA", to: "/shop?brand=Dolce%20%26%20Gabbana", className: "font-medium tracking-[-0.01em] text-[11px] md:text-[13px]" },
  { label: "HUGO BOSS", to: "/shop?brand=Hugo%20Boss", className: "font-black tracking-[0.04em] text-[16px] md:text-[20px]" },
  { label: "LAFAYETTE 148", sub: "NEW YORK", to: "/shop?brand=Lafayette%20148", className: "font-medium tracking-[0.14em] text-[10px] md:text-[12px]" },
];

export interface CollectionSlide {
  eyebrow: string;
  title: string;
  to: string;
  image: string;
  imgClass?: string;
}

/** Each banner cycles through its slides; all three banners change together. */
export const COLLECTION_BANNERS: CollectionSlide[][] = [
  [
    {
      eyebrow: "COLLECTION",
      title: "Luxury Bags for Women",
      to: "/shop?category=accessories",
      image: ASSETS.collections.luxuryBags,
      imgClass: "object-[center_62%]",
    },
    {
      eyebrow: "FOR SUMMER",
      title: "Trendy Sunglasses 2023",
      to: "/shop?category=accessories",
      image: ASSETS.collections.sunglasses,
      imgClass: "object-[center_35%]",
    },
  ],
  [
    {
      eyebrow: "COLLECTION",
      title: "Natural Leather Bags",
      to: "/shop?category=accessories",
      image: ASSETS.collections.leatherBags,
    },
    {
      eyebrow: "COLLECTION",
      title: "Summer Collection",
      to: "/shop?category=women",
      image: ASSETS.collections.summer,
      imgClass: "object-[center_30%]",
    },
  ],
  [
    {
      eyebrow: "DISCOUNT",
      title: "-30% for Spring Collection",
      to: "/shop?sale=true",
      image: ASSETS.collections.spring,
      imgClass: "object-[center_35%]",
    },
    {
      eyebrow: "NEW",
      title: "Grand Premium Suits",
      to: "/shop?category=men",
      image: ASSETS.collections.suits,
    },
  ],
];

export interface BrandEntry {
  name: string;
  /** Brand value used by the shop filter (matches Product.brand). */
  filter: string;
  label: string;
  sub?: string;
  className: string;
}

/** Brands page directory. Logos are typographic wordmarks; swap `label`/`className` to restyle one. */
export const BRAND_DIRECTORY: BrandEntry[] = [
  { name: "Akris", filter: "Akris", label: "A-K-R-I-S-", className: "font-black tracking-[0.06em] text-[22px]" },
  { name: "Alexander McQueen", filter: "Alexander McQueen", label: "Alexander McQUEEN", className: "font-serif tracking-[-0.03em] text-[16px]" },
  { name: "Alice + Olivia", filter: "Alice + Olivia", label: "alice + olivia", sub: "BY STACEY BENDET", className: "font-light tracking-[0.22em] text-[16px]" },
  { name: "Allsaints", filter: "Allsaints", label: "ALLSAINTS", className: "font-serif tracking-[0.3em] text-[16px]" },
  { name: "Balmain", filter: "Balmain", label: "BALMAIN", sub: "PARIS", className: "font-extrabold tracking-[0.1em] text-[24px]" },
  { name: "Berle", filter: "Berle", label: "BERLE", className: "font-serif font-bold tracking-[0.45em] text-[20px]" },
  { name: "Boss", filter: "Hugo Boss", label: "HUGO BOSS", className: "font-black tracking-[0.05em] text-[20px]" },
  { name: "Bottega Veneta", filter: "Bottega Veneta", label: "BOTTEGA VENETA", className: "font-serif tracking-[0.05em] text-[16px]" },
  { name: "Burberry", filter: "Burberry", label: "BURBERRY", className: "font-extrabold tracking-[0.02em] text-[23px]" },
  { name: "Christian Louboutin", filter: "Christian Louboutin", label: "Christian Louboutin", className: "font-serif italic tracking-[-0.02em] text-[20px]" },
  { name: "Dolce&Gabbana", filter: "Dolce & Gabbana", label: "DOLCE&GABBANA", className: "font-semibold tracking-[-0.04em] text-[16px]" },
  { name: "Fabiana Filippi", filter: "Fabiana Filippi", label: "FABIANA FILIPPI", className: "font-serif tracking-[0.35em] text-[11px]" },
  { name: "Fendi", filter: "Fendi", label: "FENDI", className: "font-black tracking-[-0.02em] text-[34px]" },
  { name: "Frame", filter: "Frame", label: "FRAME", className: "font-bold tracking-[0.3em] text-[24px]" },
  { name: "Isabel Marant", filter: "Isabel Marant", label: "ISABEL", sub: "MARANT", className: "font-black tracking-[0.25em] text-[17px]" },
  { name: "Lafayette 148 New York", filter: "Lafayette 148 New York", label: "LAFAYETTE 148", sub: "NEW YORK", className: "font-semibold tracking-[0.12em] text-[15px]" },
  { name: "Mac Duggal", filter: "Mac Duggal", label: "MAC DUGGAL", className: "font-normal tracking-[0.25em] text-[16px]" },
  { name: "Missoni", filter: "Missoni", label: "MISSONI", className: "font-serif font-black tracking-[-0.02em] text-[25px]" },
  { name: "Nike", filter: "Nike", label: "NIKE", className: "font-black italic tracking-[-0.03em] text-[28px]" },
  { name: "Oh La La Cheri", filter: "Oh La La Cheri", label: "OH LÀ LÀ CHÉRI", sub: "PARIS", className: "font-serif font-semibold text-[16px]" },
  { name: "Opposuits", filter: "Opposuits", label: "OPPOSUITS", className: "font-black tracking-[-0.01em] text-[24px]" },
  { name: "Peter Millar", filter: "Peter Millar", label: "PETER MILLAR", className: "font-extrabold tracking-[0.12em] text-[14px]" },
  { name: "Piferi", filter: "Piferi", label: "PIFERI", className: "font-serif font-light tracking-[0.2em] text-[26px]" },
  { name: "Prada", filter: "Prada", label: "PRADA", className: "font-serif font-bold tracking-[0.12em] text-[26px]" },
  { name: "Ralph Lauren", filter: "Ralph Lauren", label: "RALPH LAUREN", className: "font-serif tracking-[0.25em] text-[13px]" },
  { name: "Reiss", filter: "Reiss", label: "REISS", className: "font-medium tracking-[0.3em] text-[26px]" },
  { name: "Stella Mccartney", filter: "Stella McCartney", label: "STELLA McCARTNEY", className: "font-light tracking-[0.2em] text-[11px] text-ink/60" },
  { name: "Ted Baker London", filter: "Ted Baker London", label: "TED BAKER", sub: "LONDON", className: "font-semibold tracking-[0.45em] text-[17px]" },
  { name: "The Row", filter: "The Row", label: "THE ROW", className: "font-light tracking-[0.35em] text-[20px]" },
  { name: "Valentino", filter: "Valentino", label: "VALENTINO", sub: "GARAVANI", className: "font-serif tracking-[-0.01em] text-[22px]" },
  { name: "Vuori", filter: "Vuori", label: "vuori", className: "font-serif font-medium tracking-[0.02em] text-[34px]" },
  { name: "Wit & Wisdom", filter: "Wit & Wisdom", label: "WIT&WISDOM", className: "font-semibold tracking-[0.02em] text-[16px]" },
  { name: "Wolford", filter: "Wolford", label: "Wolford", className: "border-x-[5px] border-ink px-2 font-black tracking-[0.01em] text-[22px]" },
  { name: "Yves Saint Laurent", filter: "Yves Saint Laurent", label: "YvesSaintLaurent", className: "font-serif tracking-[-0.05em] text-[18px]" },
  { name: "Zara", filter: "Zara", label: "ZARA", className: "font-serif tracking-[-0.08em] text-[40px]" },
  { name: "Zegna", filter: "Zegna", label: "ZEGNA", className: "font-serif font-semibold tracking-[-0.03em] text-[34px]" },
  { name: "Zella", filter: "Zella", label: "ZELLA", className: "font-black tracking-[-0.08em] text-[38px]" },
];

export const brandEntryFor = (brand: string) =>
  BRAND_DIRECTORY.find(
    (b) => b.filter.toLowerCase() === brand.toLowerCase() || b.name.toLowerCase() === brand.toLowerCase()
  );

export interface ContentBlock {
  eyebrow: string;
  title: string;
  paragraphs: string[];
}

export const SHOP_CONTENT: ContentBlock = {
  eyebrow: "The MODERNO edit",
  title: "Luxury Fashion, Thoughtfully Curated",
  paragraphs: [
    "MODERNO brings together womenswear, menswear, kidswear and accessories from the world's most considered labels. Every piece in the shop is chosen by our buying team for its fabric, its finish and its ability to stay relevant long after the season ends.",
    "Browse sculptural evening gowns from Bottega Veneta and Yves Saint Laurent, relaxed denim from Frame and Isabel Marant, performance pieces from Nike and Zella, and finishing touches from Prada, Fendi and Dolce & Gabbana. Use the filters to narrow the edit by category, price, colour, size, textile, style or brand.",
    "Not sure about fit? Each product page includes a detailed size guide with body measurements in inches and centimetres, and our client advisors are available Monday to Friday to help you choose. Orders over $500 ship free, and unworn pieces can be returned within 30 days.",
    "We work only with brands and authorised partners, so every item arrives authentic, in its original packaging and wrapped in our signature black box — ready to keep or to give.",
  ],
};

export const BRANDS_CONTENT: ContentBlock = {
  eyebrow: "Our maisons",
  title: "The World's Most Considered Labels",
  paragraphs: [
    "From heritage houses such as Prada, Valentino and Burberry to modern names like Frame, Vuori and Zella, MODERNO partners with designers who share our belief in quality over quantity.",
    "Each brand is sourced directly or through an authorised partner, so every piece arrives authentic and complete with original packaging. Select a logo above to explore that designer's full edit in the shop.",
    "New labels join the store every season. Sign up to our newsletter to hear first when a new maison arrives, along with early access to sales and private appointments.",
  ],
};

export const BRAND_STORIES: Record<string, string> = {
  Prada:
    "Prada time and time again proves themselves an influential force in the fashion industry. For over 100 years, Prada has designed and sold beautifully crafted and ingenious handbags, clothes, shoes, and accessories for women, men, and now children. Prada today has become synonymous with luxury goods and never fails to disappoint year-in and year-out.",
  "Yves Saint Laurent":
    "French designer Yves Saint Laurent revolutionized the '60s and '70s with his menswear-inspired silhouettes; in 1983, he became the first living fashion designer to be honored by the Metropolitan Museum of Art. Today, creative director Anthony Vaccarello continues to redefine Parisian chic.",
};

export const brandStoryFor = (brand: string) =>
  BRAND_STORIES[brand] ??
  `${brand} pieces are selected by the MODERNO buying team for their craftsmanship, considered materials and lasting design. Each item is checked by our atelier before dispatch and arrives in its original packaging.`;

export const PRODUCT_REVIEWS = [
  {
    name: "Emma Watson",
    date: "March 12, 2023",
    rating: 5,
    text: "Beautiful quality and the fit is exactly as described in the size guide. It arrived beautifully wrapped and two days earlier than expected.",
  },
  {
    name: "Olivia Brown",
    date: "February 28, 2023",
    rating: 5,
    text: "The fabric feels even better in person. I wore it to a wedding and received compliments all evening — worth every penny.",
  },
];

export const SIZE_CHART = {
  note: "Measurements refer to body size, not garment size. If you are between sizes, we recommend taking the larger size.",
  rows: [
    { size: "XS", us: "2", bust: [31, 32], waist: [24, 25], hip: [34, 35] },
    { size: "S", us: "4", bust: [33, 34], waist: [26, 27], hip: [36, 37] },
    { size: "M", us: "6", bust: [35, 36], waist: [28, 29], hip: [38, 39] },
    { size: "L", us: "8", bust: [37, 38], waist: [30, 31], hip: [40, 41] },
    { size: "XL", us: "10", bust: [39, 40], waist: [32, 33], hip: [42, 43] },
  ],
};

export const MARQUEE_ITEMS = [
  "FREE DELIVERY",
  "MONEY BACK GUARANTEE",
  "24/7 SUPPORT",
  "HIGH QUALITY COTTON",
];

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  cover: string;
  author: string;
  body: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "summer-collections",
    title: "Summer Collections",
    category: "News",
    date: "April 23 2023",
    readTime: "4 min read",
    cover: "/blogs/moderno-2338813525-960x538.jpg",
    author: "Clara Bennington",
    excerpt:
      "Summer is just around the corner which means it is time to update our wardrobes with the latest fashion trends.",
    body: [
      "Summer is just around the corner which means it is time to update our wardrobes with the latest fashion trends. This season the focus is on light fabrics and relaxed shapes that move easily through long warm days.",
      "Linen and cotton lead the way in soft neutral tones. Think loose shirting and wide trousers paired with simple sandals. Every piece is chosen to be worn on repeat and to look better with each wash.",
      "Dresses stay fluid and unfussy. Look for clean necklines and fabrics that hold their shape without clinging. A single well cut dress can carry you from a morning in the city to dinner by the water.",
      "Finish with considered accessories. A woven bag and a pair of sunglasses are all you need. The goal this summer is ease and a wardrobe that feels like yours.",
    ],
  },
  {
    slug: "best-gifts-for-holidays",
    title: "Best Gifts for Holidays",
    category: "Discounts",
    date: "April 23 2023",
    readTime: "5 min read",
    cover: "/blogs/moderno-2338441644-960x538.jpg",
    author: "Marcus Vale",
    excerpt:
      "The holiday season is a time for joy celebration and giving. Finding the perfect gift for your loved ones can be a challenge but with a little thought and creativity.",
    body: [
      "The holiday season is a time for joy celebration and giving. Finding the perfect gift for your loved ones can be a challenge but with a little thought and creativity it becomes one of the most rewarding parts of the year.",
      "Start with the person. Think about how they dress and what they reach for every morning. A fine knit or a quality leather accessory is almost always welcome because it gets used and kept.",
      "Choose pieces that last. A well made scarf or a classic bag will outlive any trend and carry the memory of the day it was given.",
      "Finally take advantage of seasonal offers. Our holiday discounts make it easier to give something special without compromise.",
    ],
  },
  {
    slug: "gigi-hadid-show-our-new-luxury-collection",
    title: "Gigi Hadid Show Our New Luxury Collection",
    category: "Promo",
    date: "April 23 2023",
    readTime: "4 min read",
    cover: "/blogs/moderno-2338177441-960x538.jpg",
    author: "Iris Almeida",
    excerpt: "Fashion icon Gigi Hadid has once again taken the fashion world by storm with her latest collection.",
    body: [
      "Fashion icon Gigi Hadid has once again taken the fashion world by storm with her latest collection. The new luxury line is built around sharp tailoring and a restrained palette.",
      "Black dominates the range with structured jackets and fine knitwear designed to be layered. Each piece is cut with a clean line and finished by hand.",
      "The collection arrives in our shop this season. Explore the full edit and find the pieces that suit your own style.",
    ],
  },
  {
    slug: "new-trends-in-clothes-industry-in-2023",
    title: "New Trends in Clothes Industry in 2023",
    category: "News",
    date: "April 23 2023",
    readTime: "6 min read",
    cover: "/blogs/moderno-2607419203-960x538.jpg",
    author: "Jonas Perl",
    excerpt:
      "The fashion industry is always evolving and 2023 is no exception. As we move further into the new year here are some of the latest fashion trends.",
    body: [
      "The fashion industry is always evolving and 2023 is no exception. As we move further into the new year here are some of the latest fashion trends worth knowing.",
      "Black remains the quiet favourite with silhouettes that range from fluid and draped to sharp and sculpted. A single bold shoulder or a voluminous sleeve is enough to turn a simple dress into a statement.",
      "Colour blocking in black and white continues to shape evening wear. Clean contrast and strong lines make these pieces easy to style and hard to forget.",
      "Across the board shoppers are choosing fewer and better pieces. Quality and fit matter more than ever.",
    ],
  },
];

export const blogBySlug = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

export const FAQS = [
  {
    q: "How long will my order take to arrive?",
    a: "Standard delivery arrives within 3–5 business days, and express delivery within 1–2 business days. Orders placed before 2:00 PM on a business day are dispatched the same day.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes. We ship to more than 60 countries. International orders usually arrive within 5–10 business days, and duties are calculated at checkout for supported destinations.",
  },
  {
    q: "What is your returns policy?",
    a: "Unworn pieces in their original packaging may be returned within 30 days of delivery. Simply start a return from your account and book a collection with our courier partner.",
  },
  {
    q: "Are the products authentic?",
    a: "Every piece is sourced directly from the brand or an authorised partner and arrives with original packaging and authentication where applicable.",
  },
  {
    q: "How should I choose my size?",
    a: "Each product page includes a size guide with body measurements. Our sizes run XS–XL and fit true to size unless noted. If you are between sizes, we recommend sizing up for a relaxed fit.",
  },
  {
    q: "Can I change or cancel my order?",
    a: "Orders can be changed or cancelled within one hour of purchase. After that, the parcel may already be in picking, but you can still return it once it arrives.",
  },
  {
    q: "Do you offer gift wrapping?",
    a: "Yes — gift wrapping is available at checkout for a small fee. Orders arrive in our signature black box with a blank card and no pricing information.",
  },
  {
    q: "How do I care for my garments?",
    a: "Care instructions are printed on the label of every piece and listed on each product page under Details & Care. When in doubt, a specialist dry cleaner is the safest choice.",
  },
];

export const CAREERS = [
  {
    title: "Senior Pattern Cutter",
    location: "New York, NY",
    type: "Full-time",
    description:
      "Work alongside our head cutter to develop patterns for the women's and men's collections. Five or more years of luxury tailoring experience required.",
  },
  {
    title: "E-Commerce Stylist",
    location: "New York, NY · Hybrid",
    type: "Full-time",
    description:
      "Shape the visual language of moderno.com — from PDP styling to seasonal edits. A strong editorial eye and commercial instinct are essential.",
  },
  {
    title: "Client Advisor",
    location: "New York, NY",
    type: "Full-time",
    description:
      "Deliver a personal, informed experience for our private clients in the flagship salon. Experience in luxury retail and a genuine love of fashion required.",
  },
];

export const ABOUT_VALUES = [
  {
    title: "Considered Design",
    text: "Every piece begins with a question: will this still feel relevant in ten years? We design slowly and edit ruthlessly.",
  },
  {
    title: "Honest Materials",
    text: "We work with mills that can trace their fibre back to the source, favouring wool, silk, linen and leather that age beautifully.",
  },
  {
    title: "Human Service",
    text: "Our advisors are stylists, not salespeople. They will tell you when something is wrong — and when nothing is needed at all.",
  },
];

export const ABOUT_TEAM = [
  { name: "Elena Marchetti", role: "Creative Director", image: ASSETS.team[0] },
  { name: "Jonas Perl", role: "Head of Atelier", image: ASSETS.team[1] },
  { name: "Iris Almeida", role: "Accessories Director", image: ASSETS.team[2] },
  { name: "Marcus Vale", role: "Editor in Chief", image: ASSETS.team[3] },
];

export const ABOUT_STATS = [
  { value: "1998", label: "FOUNDED IN NEW YORK" },
  { value: "64", label: "CURATED PRODUCTS" },
  { value: "41", label: "PARTNER MAISONS" },
  { value: "60+", label: "COUNTRIES SHIPPED" },
];
