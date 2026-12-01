import { imageForProduct } from "./assets";

export type Category = "women" | "men" | "kids" | "accessories";

export interface ProductColor {
  name: string;
  hex: string;
}

/**
 * Stock Status. Set `stockStatus: "out_of_stock"` on any product below to show a red
 * badge and disable Add to Cart; leave it out (or "in_stock") for a green badge.
 */
export type StockStatus = "in_stock" | "out_of_stock";

export interface Product {
  id: string;
  slug: string;
  brand: string;
  name: string;
  category: Category;
  subcategory: string;
  price: number;
  priceMax?: number;
  /** Variable products: price of each size variation. */
  sizePrices?: Record<string, number>;
  oldPrice?: number;
  discountPct?: number;
  badges: string[];
  colors?: ProductColor[];
  rating?: number;
  reviewCount: number;
  stock?: { sold: number; available: number };
  stockStatus: StockStatus;
  /** Derived from stockStatus. */
  outOfStock?: boolean;
  images: { front: string; back: string };
  gallery: string[];
  description: string;
  sizes: string[];
  details: string[];
  sku: string;
  style?: string[];
  textile?: string;
  /** Variation pre-selected when the product page opens. */
  defaults?: { size?: string; color?: string };
}

type Seed = Omit<Product, "images" | "gallery" | "sku" | "reviewCount" | "stockStatus" | "outOfStock"> & {
  stockStatus?: StockStatus;
};

const APPAREL = ["XS", "S", "M", "L", "XL"];
const ONE_SIZE = ["One Size"];
const SHOES = ["7", "8", "9", "10", "11"];

const black = { name: "Black", hex: "#0a0a0a" };
const blue = { name: "Blue", hex: "#2b3d5b" };
const brown = { name: "Brown", hex: "#4a2410" };
const ivory = { name: "Ivory", hex: "#efe9dd" };
const silver = { name: "Silver", hex: "#c9c9c9" };
const navy = { name: "Navy", hex: "#233a63" };

const core: Seed[] = [
  {
    id: "P01",
    slug: "prada-crossback-halter-dress",
    brand: "Prada",
    name: "Crossback Halter Dress",
    category: "women",
    subcategory: "Dresses",
    price: 2400,
    priceMax: 2650,
    sizePrices: { "2": 2500, "4": 2400, "6": 2550, "8": 2650 },
    defaults: { size: "2", color: "Black" },
    discountPct: 4,
    badges: ["BEST SELLER", "-4%"],
    colors: [black, navy, brown],
    style: ["For Holidays"],
    description:
      "A shapely halter dress designed with slinky crossback straps and a leg-baring slit is an elegant option for your upcoming event.",
    sizes: ["2", "4", "6", "8"],
    details: [
      "42\" center front length",
      "Halter neck",
      "Sleeveless",
      "Lined",
      "95% polyester, 5% spandex",
      "Machine wash, line dry",
      "Imported",
    ],
  },
  {
    id: "P02",
    slug: "burberry-sweetheart-strapless-lame-gown",
    brand: "Burberry",
    name: "Sweetheart Strapless Lamé Silk Blend Gown",
    category: "women",
    subcategory: "Dresses",
    price: 2500,
    badges: [],
    colors: [{ name: "Champagne", hex: "#d9c8a9" }],
    description:
      "Gathers and plissé pleating multiply the shimmer radiating from this strapless gown styled with a twist-detail sweetheart neck from a perfect-drape silk blend.",
    sizes: APPAREL,
    details: ["Sweetheart neckline", "Silk-blend lamé", "Concealed side zip", "Dry clean only"],
  },
  {
    id: "P03",
    slug: "ysl-cutout-waist-jersey-gown",
    brand: "Yves Saint Laurent",
    name: "Cutout Waist Long Sleeve Jersey Gown",
    category: "women",
    subcategory: "Dresses",
    price: 4700,
    badges: [],
    colors: [{ name: "Camel", hex: "#c4956a" }],
    rating: 5,
    description:
      "An oversized rosette unites the two halves of this arresting ruched gown sewn from crepe-textured jersey.",
    sizes: APPAREL,
    details: [
      "Hidden back-zip closure",
      "High V-neck",
      "Long sleeves",
      "100% viscose",
      "Dry clean",
      "Made in Italy",
      "Women's Designer Clothing",
    ],
  },
  {
    id: "P04",
    slug: "valentino-v-logo-pocket-wool-silk-dress",
    brand: "Valentino",
    name: "V Logo Pocket Wool & Silk Dress",
    category: "women",
    subcategory: "Dresses",
    price: 6500,
    oldPrice: 7500,
    discountPct: 13,
    badges: ["-13%"],
    colors: [ivory],
    textile: "Wool",
    description:
      "A pair of pockets is often the best thing a dress can offer, and when they appear with the iconic Valentino logo, they really reach perfection.",
    sizes: APPAREL,
    details: ["Wool-silk blend", "Patch pockets", "Tonal V logo", "Dry clean only"],
  },
  {
    id: "P05",
    slug: "stella-mccartney-crystal-cutout-satin-maxi",
    brand: "Stella McCartney",
    name: "Crystal Embellished Cutout Pleated Satin Maxi Dress",
    category: "women",
    subcategory: "Dresses",
    price: 14000,
    badges: [],
    colors: [black],
    rating: 5,
    description:
      "McCartney leans into her eponymous label's origins with early aughts-inspired pieces like this pleated satin maxi dress with cutouts and a crystal-wrapped belt.",
    sizes: APPAREL,
    details: ["Hand-set crystal embellishment", "Cutout bodice", "Knife pleats", "Made in Italy"],
  },
  {
    id: "P06",
    slug: "missoni-zigzag-lame-sleeveless-maxi-dress",
    brand: "Missoni",
    name: "Zigzag Lamé Sleeveless Maxi Dress",
    category: "women",
    subcategory: "Dresses",
    price: 9500,
    badges: [],
    colors: [{ name: "Multi", hex: "#8d6b4a" }],
    description:
      "Missoni's famed zigzag motif is set off with chic shimmer on this figure-following maxi with shoulder-baring cutaways and a thigh-high back slit.",
    sizes: APPAREL,
    details: ["Signature zigzag knit", "Lamé yarn", "Sleeveless maxi", "Made in Italy"],
  },
  {
    id: "P07",
    slug: "the-row-janita-wool-tunic-dress",
    brand: "The Row",
    name: "Janita Wool Blend Tunic Dress",
    category: "women",
    subcategory: "Dresses",
    price: 5500,
    badges: [],
    colors: [brown],
    textile: "Wool",
    description:
      "Each of the four fibers comprising this dress makes a noticeable contribution to its texture, drape, sheen and comfort, making this a staple for the season.",
    sizes: APPAREL,
    details: ["High neckline", "Wool blend", "Side slits", "Dry clean only"],
  },
  {
    id: "P08",
    slug: "missoni-sequin-zigzag-sweater-dress",
    brand: "Missoni",
    name: "Sequin Zigzag Sweater Dress",
    category: "women",
    subcategory: "Dresses",
    price: 7600,
    badges: [],
    colors: [{ name: "White", hex: "#f4f2ee" }],
    description:
      "Luminous clear sequins light up the iconic Missoni stripes on this fine-gauge bouclé sweater-dress highlighted with a leg-baring side slit.",
    sizes: APPAREL,
    details: ["Sequin-embellished knit", "Fine-gauge bouclé", "Side slit", "Made in Italy"],
  },
  {
    id: "P09",
    slug: "bottega-veneta-sequin-textured-a-line-gown",
    brand: "Bottega Veneta",
    name: "Sequin Textured Knit A-Line Gown",
    category: "women",
    subcategory: "Dresses",
    price: 6500,
    oldPrice: 7000,
    discountPct: 7,
    badges: ["-7%"],
    colors: [{ name: "Taupe", hex: "#a8998a" }],
    style: ["Fit & Flare"],
    description:
      "Shimmering sequins illuminate the textured knit of this occasion-worthy gown in a simply elegant A-line cut.",
    sizes: APPAREL,
    details: ["Sequin textured knit", "A-line silhouette", "Hidden back zip", "Made in Italy"],
  },
  {
    id: "P10",
    slug: "mac-duggal-metallic-bateau-column-gown",
    brand: "Mac Duggal",
    name: "Metallic Bateau Neck Column Gown",
    category: "women",
    subcategory: "Dresses",
    price: 3800,
    badges: [],
    colors: [navy],
    description:
      "A bateau neck and back-bearing drape bring modern elegance to a column gown fashioned with a captivating metallic finish.",
    sizes: APPAREL,
    details: ["Bateau neckline", "Metallic lace", "Back drape", "Fully lined"],
  },
  {
    id: "P11",
    slug: "nike-live-in-high-waist-leggings",
    brand: "Nike",
    name: "Live In High Waist Leggings",
    category: "women",
    subcategory: "Activewear",
    price: 200,
    badges: [],
    colors: [{ name: "Charcoal", hex: "#3b3b3b" }],
    stockStatus: "in_stock",
    description:
      "Built from moisture-wicking fabric and fitted with a no-slip waistband, these stretchy, figure-sculpting leggings keep you cool as your workout warms up.",
    sizes: APPAREL,
    details: ["High-rise waistband", "Four-way stretch", "Hidden waistband pocket", "Machine wash"],
  },
  {
    id: "P12",
    slug: "zella-excursion-hooded-long-sleeve-dress",
    brand: "Zella",
    name: "Excursion Hooded Long Sleeve Dress",
    category: "women",
    subcategory: "Activewear",
    price: 180,
    badges: ["FEATURED"],
    colors: [black],
    description:
      "Keep moving all day long in this hooded dress featuring princess seams down the front and thumbhole cuffs that keep long sleeves securely in place.",
    sizes: APPAREL,
    details: ["Attached hood", "Brushed jersey", "Thumbhole cuffs", "Machine wash"],
  },
  {
    id: "P13",
    slug: "frame-tides-open-stitch-pullover",
    brand: "Frame",
    name: "Tides Open Stitch Pullover",
    category: "women",
    subcategory: "Activewear",
    price: 350,
    badges: ["FEATURED"],
    colors: [ivory],
    description:
      "A breathable open stitch elevates the performance-ready comfort of an easy-fitting pullover finished with an adjustable drawstring at the hem.",
    sizes: APPAREL,
    details: ["Open-stitch knit", "Dropped shoulders", "Drawstring hem", "Dry clean only"],
  },
  {
    id: "P14",
    slug: "frame-interlude-rib-longline-sports-bra",
    brand: "Frame",
    name: "Interlude Rib Longline Sports Bra",
    category: "women",
    subcategory: "Activewear",
    price: 320,
    badges: ["FEATURED"],
    colors: [ivory],
    description:
      "Work up a sweat in this ribbed bra with an extra wide underbust band and vertical seams for extra support.",
    sizes: APPAREL,
    details: ["Fine rib knit", "Longline silhouette", "Removable cups", "Machine wash"],
  },
  {
    id: "P15",
    slug: "fendi-melody-fleece-pullover-sweatshirt",
    brand: "Fendi",
    name: "Melody Fleece Pullover Sweatshirt",
    category: "women",
    subcategory: "Activewear",
    price: 850,
    oldPrice: 900,
    discountPct: 6,
    badges: ["-6%", "FEATURED"],
    colors: [{ name: "Charcoal", hex: "#2f2f2f" }],
    description:
      "An adjustable drawstring cinches the wide hemline of this comfort-first fleece pullover with a slouchy turtleneck and thumbhole cuffs.",
    sizes: APPAREL,
    details: ["Brushed fleece", "Slouchy turtleneck", "Drawstring hem", "Machine wash cold"],
  },
  {
    id: "P16",
    slug: "lafayette-148-shibori-ink-straight-leg-jeans",
    brand: "Lafayette 148 New York",
    name: "York Shibori Ink Straight Leg Jeans",
    category: "women",
    subcategory: "Denim",
    price: 2800,
    badges: [],
    colors: [{ name: "Indigo", hex: "#39475f" }],
    description:
      "East meets West in these straight-leg jeans cut from stretch-kissed cotton denim and hand dyed using a traditional Shibori technique.",
    sizes: APPAREL,
    details: ["High-rise straight leg", "Shibori hand-dyed wash", "Five-pocket construction", "Machine wash cold"],
  },
  {
    id: "P17",
    slug: "ysl-skinny-jeans",
    brand: "Yves Saint Laurent",
    name: "Skinny Jeans",
    category: "women",
    subcategory: "Denim",
    price: 750,
    badges: ["FEATURED"],
    colors: [{ name: "Black wash", hex: "#26262a" }],
    description:
      "An elongated length highlights the leggy silhouette of these mid-rise, form-fitting skinny jeans that are subtly faded at the edges for character.",
    sizes: APPAREL,
    details: ["Mid-rise skinny fit", "Ankle length", "Soft stretch denim", "Machine wash cold"],
  },
  {
    id: "P18",
    slug: "isabel-marant-vikira-rigid-crop-skinny-jeans-set",
    brand: "Isabel Marant",
    name: "Vikira Rigid Crop Skinny Jeans Set",
    category: "women",
    subcategory: "Denim",
    price: 300,
    priceMax: 2800,
    sizePrices: { XS: 300, S: 450, M: 650, L: 1800, XL: 2800 },
    badges: [],
    colors: [{ name: "Light denim", hex: "#c9d6e2" }],
    description:
      "Seamed side panels smartly structure cropped skinny jeans that are cut from pure cotton and drenched with an ultralight wash.",
    sizes: APPAREL,
    details: ["Rigid organic cotton denim", "Cropped skinny leg", "Seamed side panels", "Machine wash cold"],
  },
  {
    id: "P19",
    slug: "wit-wisdom-high-waist-denim-shorts",
    brand: "Wit & Wisdom",
    name: "High Waist Denim Shorts",
    category: "women",
    subcategory: "Denim",
    price: 300,
    badges: [],
    colors: [{ name: "Light denim", hex: "#a8b7c6" }],
    style: ["Casual"],
    description: "Rock a casual-cool vibe in these light-wash jeans shorts designed with a comfy high waist.",
    sizes: APPAREL,
    details: ["High-rise fit", "Rolled hem", "Five-pocket construction", "Machine wash cold"],
  },
  {
    id: "P20",
    slug: "frame-le-cutoff-denim-shorts",
    brand: "Frame",
    name: "Le Cutoff Denim Shorts",
    category: "women",
    subcategory: "Denim",
    price: 100,
    oldPrice: 150,
    discountPct: 33,
    badges: ["-33%"],
    colors: [black],
    stock: { sold: 11, available: 9 },
    description: "A relaxed fit boosts the laid-back vibe.",
    sizes: APPAREL,
    details: ["Mid-rise cutoff", "Rolled hem", "Rigid denim", "Machine wash cold"],
  },
  {
    id: "P21",
    slug: "wolford-cotton-contour-shaping-bodysuit",
    brand: "Wolford",
    name: "Cotton Contour 3W Shaping Bodysuit",
    category: "women",
    subcategory: "Lingerie",
    price: 450,
    badges: ["FEATURED"],
    colors: [black],
    description:
      "Create a smooth look under outfits with a stretch-cotton bodysuit that seamlessly shapes the stomach, waist, hips and bottom.",
    sizes: APPAREL,
    details: ["Contour knit", "Snap gusset closure", "Scoop neckline", "Machine wash cold"],
  },
  {
    id: "P22",
    slug: "wolford-opaque-tights",
    brand: "Wolford",
    name: "Opaque Tights",
    category: "women",
    subcategory: "Lingerie",
    price: 250,
    badges: [],
    colors: [{ name: "White", hex: "#f4f2ee" }],
    description: "Finish off your look with these stunningly opaque tights.",
    sizes: ["S", "M", "L", "XL"],
    details: ["70 denier", "Matte finish", "Soft waistband", "Hand wash"],
  },
  {
    id: "P23",
    slug: "wolford-dena-harness-strappy-teddy",
    brand: "Wolford",
    name: "Dena Harness Strappy Teddy",
    category: "women",
    subcategory: "Lingerie",
    price: 1800,
    badges: [],
    colors: [black],
    stock: { sold: 6, available: 4 },
    description:
      "Leave little to the imagination in this seductively strappy teddy that pairs a tempting open-cup underwire body with a removable harness and garter straps.",
    sizes: ["XS", "S", "M", "L"],
    details: ["Harness strap detail", "Stretch tulle", "Adjustable closures", "Hand wash"],
  },
  {
    id: "P24",
    slug: "oh-la-la-cheri-lace-bra-set",
    brand: "Oh La La Cheri",
    name: "Lace Underwire Bra, G-String & Garter Belt Set",
    category: "women",
    subcategory: "Lingerie",
    price: 350,
    badges: [],
    colors: [black],
    description:
      "Leave little to the imagination in this seductively sultry lace set that pairs an underwire bra with a barely there thong and tie-back garter belt.",
    sizes: ["XS", "S", "M", "L"],
    details: ["Three-piece set", "Floral lace", "Underwire support", "Hand wash"],
  },
];

interface ExtraSeed {
  id: string;
  brand: string;
  name: string;
  category: Category;
  subcategory: string;
  price: number;
  oldPrice?: number;
  discountPct?: number;
  badges?: string[];
  colors?: ProductColor[];
  rating?: number;
  stock?: { sold: number; available: number };
  sizes?: string[];
  stockStatus?: StockStatus;
  textile?: string;
  style?: string[];
}

const extras: ExtraSeed[] = [
  // ---- MEN (14)
  { id: "M01", brand: "Hugo Boss", name: "Twinford Tailored Wool Suit", category: "men", subcategory: "Suits", price: 1290, colors: [{ name: "Navy", hex: "#26334a" }], rating: 4.8, badges: ["BEST SELLER"], textile: "Wool" },
  { id: "M02", brand: "Burberry", name: "Kensington Heritage Trench Coat", category: "men", subcategory: "Outerwear", price: 2390, oldPrice: 2890, discountPct: 17, badges: ["-17%"], colors: [{ name: "Honey", hex: "#c4a675" }], rating: 4.9, stock: { sold: 14, available: 6 } },
  { id: "M03", brand: "Prada", name: "Re-Nylon Zip Overshirt", category: "men", subcategory: "Outerwear", price: 1150, colors: [black] },
  { id: "M04", brand: "The Row", name: "Demir Wool Blazer", category: "men", subcategory: "Suits", price: 2900, colors: [{ name: "Charcoal", hex: "#3c3c3c" }], rating: 5, textile: "Wool" },
  { id: "M05", brand: "Hugo Boss", name: "Slim-Fit Cotton Poplin Shirt", category: "men", subcategory: "Shirts", price: 120, colors: [{ name: "White", hex: "#f4f2ee" }] },
  { id: "M06", brand: "Frame", name: "Traveler Midweight Trousers", category: "men", subcategory: "Trousers", price: 290, colors: [{ name: "Stone", hex: "#b9ad9b" }] },
  { id: "M07", brand: "Prada", name: "Cashmere Crewneck Sweater", category: "men", subcategory: "Knitwear", price: 1450, badges: ["FEATURED"], colors: [{ name: "Grey", hex: "#8f8f8f" }], rating: 4.9 },
  { id: "M08", brand: "Burberry", name: "Herringbone Wool Car Coat", category: "men", subcategory: "Outerwear", price: 1890, colors: [{ name: "Camel", hex: "#b08b5c" }], textile: "Wool" },
  { id: "M09", brand: "Hugo Boss", name: "Eren Leather Penny Loafers", category: "men", subcategory: "Shoes", price: 495, sizes: SHOES, colors: [{ name: "Cognac", hex: "#7b4a2a" }], textile: "Leather" },
  { id: "M10", brand: "Prada", name: "Cloudbust Thunder Sneakers", category: "men", subcategory: "Shoes", price: 1050, sizes: SHOES, colors: [black, { name: "White", hex: "#f1f0ec" }], badges: ["NEW"] },
  { id: "M11", brand: "The Row", name: "Dune Cotton Oversized Shirt", category: "men", subcategory: "Shirts", price: 690, colors: [black, { name: "Ivory", hex: "#eee7da" }] },
  { id: "M12", brand: "Frame", name: "Pleated Wool Trousers", category: "men", subcategory: "Trousers", price: 320, badges: ["FEATURED"], colors: [{ name: "Graphite", hex: "#484848" }], textile: "Wool" },
  { id: "M13", brand: "Hugo Boss", name: "Monogram Knit Polo", category: "men", subcategory: "Knitwear", price: 240, colors: [{ name: "Navy", hex: "#2a3548" }] },
  { id: "M14", brand: "Burberry", name: "Hampshire Quilted Jacket", category: "men", subcategory: "Outerwear", price: 1490, colors: [black], rating: 4.7 },

  // ---- KIDS (12)
  { id: "K01", brand: "Burberry", name: "Kids Tiered Tulle Dress", category: "kids", subcategory: "Dresses", price: 290, colors: [ivory] },
  { id: "K02", brand: "Hugo Boss", name: "Kids Tailored White Suit", category: "kids", subcategory: "Outerwear", price: 260, colors: [{ name: "White", hex: "#f3f1ec" }] },
  { id: "K03", brand: "Moncler Enfant", name: "Kids Padded Hooded Jacket", category: "kids", subcategory: "Outerwear", price: 620, oldPrice: 740, discountPct: 16, badges: ["-16%"], colors: [{ name: "Red", hex: "#8f2e2e" }], rating: 4.9 },
  { id: "K04", brand: "Stella McCartney Kids", name: "Rainbow Graphic Sweatshirt", category: "kids", subcategory: "Tops", price: 150, colors: [{ name: "Ecru", hex: "#efe8da" }] },
  { id: "K05", brand: "Burberry", name: "Kids Vintage Check Sneakers", category: "kids", subcategory: "Shoes", price: 270, sizes: ["28", "29", "30", "31", "32"], colors: [{ name: "Beige", hex: "#d9ccb4" }] },
  { id: "K06", brand: "Frame", name: "Mini Denim Trucker Jacket", category: "kids", subcategory: "Outerwear", price: 180, colors: [{ name: "Denim", hex: "#5d7896" }] },
  { id: "K07", brand: "Nike", name: "Kids Sportswear Club Hoodie", category: "kids", subcategory: "Tops", price: 55, colors: [{ name: "Grey", hex: "#9c9c9c" }] },
  { id: "K08", brand: "Nike", name: "Kids Dri-FIT Leggings", category: "kids", subcategory: "Bottoms", price: 40, colors: [black] },
  { id: "K09", brand: "Bonpoint", name: "Corduroy Pinafore Dress", category: "kids", subcategory: "Dresses", price: 240, colors: [{ name: "Chestnut", hex: "#7d5337" }] },
  { id: "K10", brand: "Moncler Enfant", name: "Kids Padded Vest", category: "kids", subcategory: "Outerwear", price: 480, badges: ["FEATURED"], colors: [{ name: "Navy", hex: "#233149" }] },
  { id: "K11", brand: "Burberry", name: "Kids Wool Button Cardigan", category: "kids", subcategory: "Tops", price: 220, colors: [{ name: "Camel", hex: "#bd9a70" }], textile: "Wool" },
  { id: "K12", brand: "Zella Girl", name: "Girls Ribbed Long Sleeve Tee", category: "kids", subcategory: "Tops", price: 35, colors: [{ name: "Pink", hex: "#d8b9b4" }] },

  // ---- ACCESSORIES (16)
  { id: "A01", brand: "Prada", name: "Galleria Saffiano Leather Bag", category: "accessories", subcategory: "Bags", price: 3900, oldPrice: 4300, discountPct: 9, badges: ["-9%", "BEST SELLER"], sizes: ONE_SIZE, colors: [black], rating: 5, textile: "Leather" },
  { id: "A02", brand: "Bottega Veneta", name: "Andiamo Intrecciato Clutch", category: "accessories", subcategory: "Bags", price: 2850, badges: ["FEATURED"], sizes: ONE_SIZE, colors: [{ name: "Sage", hex: "#8b9579" }], rating: 4.9, textile: "Leather" },
  { id: "A03", brand: "Burberry", name: "Knight Chain Shoulder Bag", category: "accessories", subcategory: "Bags", price: 1190, sizes: ONE_SIZE, colors: [black, { name: "Tan", hex: "#b08a5e" }], textile: "Leather" },
  { id: "A04", brand: "Valentino", name: "VLogo Signature Leather Belt", category: "accessories", subcategory: "Belts", price: 590, sizes: ONE_SIZE, colors: [black, { name: "Red", hex: "#a12b26" }], textile: "Leather" },
  { id: "A05", brand: "Saint Laurent", name: "SL M94 Acetate Sunglasses", category: "accessories", subcategory: "Sunglasses", price: 380, sizes: ONE_SIZE, colors: [{ name: "Gold", hex: "#c8a96b" }], style: ["Casual"] },
  { id: "A06", brand: "Lafayette 148", name: "Silk Twill Printed Scarf", category: "accessories", subcategory: "Scarves", price: 250, sizes: ONE_SIZE, colors: [{ name: "Multi", hex: "#8b6b55" }] },
  { id: "A07", brand: "Cartier", name: "Tank Must Steel Watch", category: "accessories", subcategory: "Jewelry & Watches", price: 3150, badges: ["FEATURED"], sizes: ONE_SIZE, colors: [silver], rating: 5 },
  { id: "A08", brand: "Tiffany & Co.", name: "Diamond Solitaire Pendant", category: "accessories", subcategory: "Jewelry & Watches", price: 1450, sizes: ONE_SIZE, colors: [silver] },
  { id: "A09", brand: "Prada", name: "Symbole Acetate Sunglasses", category: "accessories", subcategory: "Sunglasses", price: 430, sizes: ONE_SIZE, colors: [{ name: "Tortoise", hex: "#6b4a2f" }] },
  { id: "A10", brand: "Fendi", name: "Baguette Mini Chain Bag", category: "accessories", subcategory: "Bags", price: 2450, oldPrice: 2700, discountPct: 9, badges: ["-9%"], sizes: ONE_SIZE, colors: [{ name: "Pink", hex: "#c99aa2" }], textile: "Leather" },
  { id: "A11", brand: "Yves Saint Laurent", name: "Cassandre Leather Belt", category: "accessories", subcategory: "Belts", price: 475, sizes: ONE_SIZE, colors: [black, brown], textile: "Leather" },
  { id: "A12", brand: "Wolford", name: "Merino Wool Scarf", category: "accessories", subcategory: "Scarves", price: 180, sizes: ONE_SIZE, colors: [{ name: "Grey", hex: "#9a9a9a" }], textile: "Wool" },
  { id: "A13", brand: "Bottega Veneta", name: "Intrecciato Leather Card Case", category: "accessories", subcategory: "Bags", price: 330, sizes: ONE_SIZE, colors: [brown, black], textile: "Leather" },
  { id: "A14", brand: "Nike", name: "Air Max 1 Sneakers", category: "accessories", subcategory: "Shoes", price: 150, oldPrice: 180, discountPct: 17, badges: ["-17%"], sizes: SHOES, colors: [{ name: "White", hex: "#f0efea" }] },
  { id: "A15", brand: "Dolce & Gabbana", name: "Embellished Top Handle Bag", category: "accessories", subcategory: "Bags", price: 3450, badges: ["NEW"], sizes: ONE_SIZE, colors: [black], rating: 5 },
  { id: "A16", brand: "Christian Louboutin", name: "Metallic Pointed Toe Pumps", category: "accessories", subcategory: "Shoes", price: 895, sizes: SHOES, colors: [{ name: "Gold", hex: "#c8a96b" }], textile: "Leather" },
];

const extraDescriptions: Record<Category, string> = {
  women: "A considered piece from the women's edit, cut to move easily and made to last for seasons.",
  men: "Cut with a confident shoulder and a clean finish, this piece brings quiet structure to an everyday wardrobe.",
  kids: "Considered, hard-wearing and easy to move in — a small-scale piece made with the same standards as the main line.",
  accessories: "A considered finishing piece, made from materials chosen to age well and designed to be carried for years.",
};

const extraDetails: Record<Category, string[]> = {
  women: ["Relaxed fit", "Premium fabric", "Imported", "Dry clean only"],
  men: ["Modern tailored fit", "Premium Italian cloth", "Made in Italy", "Dry clean only"],
  kids: ["Soft, durable fabric", "Designed for movement", "Machine wash cold", "Imported"],
  accessories: ["Signature hardware", "Protective dust bag included", "Made in Italy", "Specialist clean only"],
};

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const skuFor = (id: string) =>
  `3546${String(id.charCodeAt(0) * 100000 + Number(id.slice(1)) * 7919).padStart(9, "0")}`;

const finalize = (seed: Seed): Product => {
  const images = imageForProduct(seed.id, seed.id);
  const stockStatus: StockStatus = seed.stockStatus ?? "in_stock";
  return {
    ...seed,
    stockStatus,
    outOfStock: stockStatus === "out_of_stock",
    images,
    gallery: Array.from(new Set([images.front, images.back])),
    sku: skuFor(seed.id),
    reviewCount: seed.rating ? 2 : 0,
  };
};

const fromExtra = (seed: ExtraSeed): Seed => ({
  ...seed,
  slug: `${seed.id.toLowerCase()}-${slugify(seed.name)}`,
  badges: seed.badges ?? [],
  sizes: seed.sizes ?? (seed.category === "accessories" ? ONE_SIZE : APPAREL),
  description: extraDescriptions[seed.category],
  details: extraDetails[seed.category],
});

export const PRODUCTS: Product[] = [...core, ...extras.map(fromExtra)].map(finalize);

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);
export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const byCategory = (category: Category) =>
  PRODUCTS.filter((p) => p.category === category);

export const SALE_PRODUCTS = PRODUCTS.filter(
  (p) => p.oldPrice !== undefined || p.discountPct !== undefined
);

/** A product the shopper must configure (size and/or colour) before adding to the bag. */
export const isVariable = (p: Product) => p.sizes.length > 1 || (p.colors?.length ?? 0) > 1;

/** Price of the chosen size variation, or the base price when none applies. */
export const priceFor = (p: Product, size?: string) => {
  const variation = size ? p.sizePrices?.[size] : undefined;
  return variation ?? p.price;
};

const pickProducts = (ids: string[]) =>
  ids.map((id) => productById(id)).filter((p): p is Product => Boolean(p));

/** Big sales edits, one per home-page tab. */
export const BIG_SALES: Record<Category, Product[]> = {
  women: pickProducts(["P01", "P04", "P09", "P15", "P20"]),
  men: pickProducts(["M01", "M04", "M05", "M11", "M13"]),
  kids: pickProducts(["K01", "K02", "K03", "K10", "K05"]),
  accessories: pickProducts(["A15", "A05", "A16", "A01", "A07"]),
};

export const BRANDS = Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort();

export const ALL_SIZES = ["XS", "S", "M", "L", "XL", "2", "4", "6", "8"];

export const STYLES = ["Casual", "Fit & Flare", "For Holidays"];

export const TEXTILES = ["Wool", "Leather"] as const;

export const SUBCATEGORIES: Record<Category, string[]> = {
  women: [],
  men: [],
  kids: [],
  accessories: [],
};
PRODUCTS.forEach((p) => {
  if (!SUBCATEGORIES[p.category].includes(p.subcategory)) SUBCATEGORIES[p.category].push(p.subcategory);
});

export const PRICE_MIN = Math.min(...PRODUCTS.map((p) => p.price));
export const PRICE_MAX = Math.max(...PRODUCTS.map((p) => p.priceMax ?? p.price));

/** Colour swatches in the shop filter; each groups the product colour names it matches. */
export const COLOR_FILTERS = [
  { name: "Black", hex: "#0a0a0a", match: ["Black", "Black wash"] },
  { name: "Cream", hex: "#f2e6c9", match: ["Ivory", "Cream", "Ecru", "Champagne", "Sand", "Beige", "Stone", "Honey", "Camel", "Taupe", "Gold"] },
  { name: "Navy", hex: "#173c6b", match: ["Navy", "Blue", "Indigo", "Denim", "Light denim", "Vintage wash"] },
  { name: "Brown", hex: "#4a2410", match: ["Brown", "Chestnut", "Cognac", "Tan", "Tortoise"] },
  { name: "Green", hex: "#a8c48c", match: ["Sage", "Green"] },
  { name: "Grey", hex: "#cfcfcf", match: ["Grey", "Charcoal", "Graphite", "Silver"] },
  { name: "White", hex: "#ffffff", match: ["White"] },
];
