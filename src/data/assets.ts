/**
 * Asset registry. Images supplied by the owner were downloaded from
 * https://parkofideas.com/moderno/demo/wp-content/uploads/2023/04/ into
 * /public/assets so the storefront renders without third-party hotlinks.
 * Swap any URL below to change an image — no component edits required.
 */

const LOCAL = "/assets";
const WP = "https://parkofideas.com/moderno/demo/wp-content/uploads/2023/04";

export const FALLBACK_IMAGE =
  "https://placehold.co/600x930/f3f3f3/9a9a9a?text=MODERNO";

export const placeholder = (w: number, h: number, label = "MODERNO") =>
  `https://placehold.co/${w}x${h}/f3f3f3/9a9a9a?text=${encodeURIComponent(label)}`;

export const ASSETS = {
  logo: `${LOCAL}/ricky-1723893050.svg`,
  logoSource: `${WP}/ricky-1723893050.svg`,
  hero: `${LOCAL}/ricky-2131549808.jpg`,
  heroFallback: `${WP}/ricky-2131549808.jpg`,
  heroEvening: `${LOCAL}/ricky-2127760710.jpg`,
  heroSpring: `${LOCAL}/ricky-2131286131.jpg`,
  collections: {
    luxuryBags: `${LOCAL}/ricky-2125700451.jpg`,
    sunglasses: `${LOCAL}/moderno-2726230275.jpg`,
    leatherBags: `${LOCAL}/ricky-2152516324.jpg`,
    summer: `${LOCAL}/ricky-2152926699.jpg`,
    spring: `${LOCAL}/ricky-2152193566.jpg`,
    suits: `${LOCAL}/moderno-2726173801.jpg`,
  },
  categoryTiles: {
    women: `${LOCAL}/ricky-2105975080.jpg`,
    men: `${LOCAL}/ricky-2106631175.jpg`,
    kids: `${LOCAL}/ricky-2106332879.jpg`,
    accessories: `${LOCAL}/ricky-2125700451.jpg`,
  },
  categoryIcons: {
    women: `${LOCAL}/moderno-2738695749.png`,
    men: `${LOCAL}/moderno-2738826553.png`,
    kids: `${LOCAL}/moderno-2738982443.png`,
    accessories: `${LOCAL}/moderno-2738505424.png`,
  },
  textiles: {
    Leather: `${LOCAL}/moderno-2638490095.jpg`,
    Wool: `${LOCAL}/moderno-2638975050.jpg`,
  },
  shopHero: {
    all: `${LOCAL}/ricky-2127760710.jpg`,
    women: `${LOCAL}/ricky-2131286131.jpg`,
    men: `${LOCAL}/ricky-2131549808.jpg`,
    kids: `${LOCAL}/ricky-2106332879.jpg`,
    accessories: `${LOCAL}/ricky-2152516324.jpg`,
  },
  payments: `${LOCAL}/ricky-2152262473.png`,
  megaPromo: `${LOCAL}/ricky-2152926699.jpg`,
  reviewsAvatars: [
    `${LOCAL}/ricky-2130614752.jpg`,
    `${LOCAL}/ricky-2132323454.jpg`,
    `${LOCAL}/ricky-2134103049.jpg`,
  ],
  blogCovers: [
    `${LOCAL}/ricky-2131549808.jpg`,
    `${LOCAL}/ricky-2105975080.jpg`,
    `${LOCAL}/ricky-2152516324.jpg`,
    `${LOCAL}/ricky-2127760710.jpg`,
    `${LOCAL}/moderno-2726173801.jpg`,
    `${LOCAL}/ricky-2106631175.jpg`,
  ],
  aboutHero: placeholder(1800, 900, "THE HOUSE OF MODERNO"),
  aboutEditorial: placeholder(900, 1100, "ATELIER"),
  team: [
    placeholder(480, 600, "TEAM 01"),
    placeholder(480, 600, "TEAM 02"),
    placeholder(480, 600, "TEAM 03"),
    placeholder(480, 600, "TEAM 04"),
  ],
  product: placeholder(600, 930, "MODERNO"),
} as const;

/** Supplied product image pairs, named by what each photo shows. Front = default, back = hover. */
export const IMAGE_PAIRS = {
  HALTER_DRESS: {
    front: `${LOCAL}/moderno-2555765914.jpg`,
    back: `${LOCAL}/moderno-2555563802.jpg`,
  },
  LAME_GOWN: {
    front: `${LOCAL}/ricky-2014594166.jpg`,
    back: `${LOCAL}/ricky-2014128808.jpg`,
  },
  ROSETTE_GOWN: {
    front: `${LOCAL}/moderno-2501517403.jpg`,
    back: `${LOCAL}/moderno-2501203121.jpg`,
  },
  VALENTINO_DRESS: {
    front: `${LOCAL}/ricky-2014887241.jpg`,
    back: `${LOCAL}/ricky-2014682334.jpg`,
  },
  SATIN_MAXI: {
    front: `${LOCAL}/ricky-2015849371.jpg`,
    back: `${LOCAL}/ricky-2015717024.jpg`,
  },
  ZIGZAG_MAXI: {
    front: `${LOCAL}/ricky-2015931365.jpg`,
    back: `${LOCAL}/ricky-2015979571.jpg`,
  },
  TUNIC_DRESS: {
    front: `${LOCAL}/ricky-2015880954.jpg`,
    back: `${LOCAL}/ricky-2015807431.jpg`,
  },
  WHITE_GOWN: {
    front: `${LOCAL}/moderno-0726125207.jpg`,
    back: `${LOCAL}/moderno-0726125207.jpg`,
  },
  SEQUIN_GOWN: {
    front: `${LOCAL}/ricky-2015851757.jpg`,
    back: `${LOCAL}/ricky-2015448916.jpg`,
  },
  LACE_COCKTAIL: {
    front: `${LOCAL}/moderno-0726220900.jpg`,
    back: `${LOCAL}/moderno-0726220900.jpg`,
  },
  LEGGINGS: {
    front: `${LOCAL}/ricky-2032352817.jpg`,
    back: `${LOCAL}/ricky-2032421204.jpg`,
  },
  HOODED_DRESS: {
    front: `${LOCAL}/ricky-2032961538.jpg`,
    back: `${LOCAL}/ricky-2032461720.jpg`,
  },
  OPEN_KNIT: {
    front: `${LOCAL}/ricky-2032416966.jpg`,
    back: `${LOCAL}/ricky-2032298709.jpg`,
  },
  SPORTS_BRA: {
    front: `${LOCAL}/ricky-2032902723.jpg`,
    back: `${LOCAL}/ricky-2032645816.jpg`,
  },
  FLEECE_TURTLENECK: {
    front: `${LOCAL}/ricky-2032834417.jpg`,
    back: `${LOCAL}/ricky-2032577095.jpg`,
  },
  SHIBORI_JEANS: {
    front: `${LOCAL}/ricky-2002588892.jpg`,
    back: `${LOCAL}/ricky-2002188661.jpg`,
  },
  SKINNY_JEANS: {
    front: `${LOCAL}/ricky-2002838282.jpg`,
    back: `${LOCAL}/ricky-2002766859.jpg`,
  },
  CROP_JEANS: {
    front: `${LOCAL}/ricky-2002775134.jpg`,
    back: `${LOCAL}/ricky-2002754038.jpg`,
  },
  DENIM_SHORTS_LIGHT: {
    front: `${LOCAL}/ricky-2007064267.jpg`,
    back: `${LOCAL}/ricky-2002573841.jpg`,
  },
  DENIM_SHORTS: {
    front: `${LOCAL}/ricky-2002823185.jpg`,
    back: `${LOCAL}/ricky-2002629635.jpg`,
  },
  BODYSUIT: {
    front: `${LOCAL}/ricky-2043564099.jpg`,
    back: `${LOCAL}/ricky-2043175446.jpg`,
  },
  TIGHTS: {
    front: `${LOCAL}/ricky-2043054890.jpg`,
    back: `${LOCAL}/ricky-2043497825.jpg`,
  },
  HARNESS_TEDDY: {
    front: `${LOCAL}/ricky-2043233892.jpg`,
    back: `${LOCAL}/ricky-2043049578.jpg`,
  },
  LACE_SET: {
    front: `${LOCAL}/ricky-2043966900.jpg`,
    back: `${LOCAL}/ricky-2043330877.jpg`,
  },
  SUNGLASSES: {
    front: `${LOCAL}/moderno-3002031408.jpg`,
    back: `${LOCAL}/moderno-3002031408.jpg`,
  },
  METALLIC_PUMPS: {
    front: `${LOCAL}/moderno-3002515926.jpg`,
    back: `${LOCAL}/moderno-3002515926.jpg`,
  },
  BEADED_BAG: {
    front: `${LOCAL}/moderno-3007330035.jpg`,
    back: `${LOCAL}/moderno-3007330035.jpg`,
  },
  GREEN_SKIRT: {
    front: `${LOCAL}/ricky-2026642546-145x225.jpg`,
    back: `${LOCAL}/ricky-2026072241-145x225.jpg`,
  },
  PRINT_SHIRT: {
    front: `${LOCAL}/ricky-2038316206-600x930.jpg`,
    back: `${LOCAL}/ricky-2038153714.jpg`,
  },
  KNIT_POLO: {
    front: `${LOCAL}/ricky-2038858427.jpg`,
    back: `${LOCAL}/ricky-2038112229.jpg`,
  },
  CHARCOAL_SUIT: {
    front: `${LOCAL}/ricky-2052010021-300x465.jpg`,
    back: `${LOCAL}/ricky-2052991390.jpg`,
  },
  NAVY_SUIT: {
    front: `${LOCAL}/ricky-2052780343-300x465.jpg`,
    back: `${LOCAL}/ricky-2052310600-300x465.jpg`,
  },
  WHITE_SHIRT: {
    front: `${LOCAL}/ricky-2038713250-300x465.jpg`,
    back: `${LOCAL}/ricky-2038488778-145x225.jpg`,
  },
  KIDS_TIERED_DRESS: {
    front: `${LOCAL}/ricky-1910624154-300x465.jpg`,
    back: `${LOCAL}/ricky-1910302219-300x465.jpg`,
  },
  KIDS_WHITE_SUIT: {
    front: `${LOCAL}/ricky-1909943134-145x225.jpg`,
    back: `${LOCAL}/ricky-1910368653-145x225.jpg`,
  },
} as const;

export type PairKey = keyof typeof IMAGE_PAIRS;

/** Product id → photo pair. Edit only this object to reassign photos. */
export const PAIR_ASSIGNMENT: Record<string, PairKey> = {
  P01: "HALTER_DRESS",
  P02: "LAME_GOWN",
  P03: "ROSETTE_GOWN",
  P04: "VALENTINO_DRESS",
  P05: "SATIN_MAXI",
  P06: "ZIGZAG_MAXI",
  P07: "TUNIC_DRESS",
  P08: "WHITE_GOWN",
  P09: "SEQUIN_GOWN",
  P10: "LACE_COCKTAIL",
  P11: "LEGGINGS",
  P12: "HOODED_DRESS",
  P13: "OPEN_KNIT",
  P14: "SPORTS_BRA",
  P15: "FLEECE_TURTLENECK",
  P16: "SHIBORI_JEANS",
  P17: "SKINNY_JEANS",
  P18: "CROP_JEANS",
  P19: "DENIM_SHORTS_LIGHT",
  P20: "DENIM_SHORTS",
  P21: "BODYSUIT",
  P22: "TIGHTS",
  P23: "HARNESS_TEDDY",
  P24: "LACE_SET",
  A05: "SUNGLASSES",
  A15: "BEADED_BAG",
  A16: "METALLIC_PUMPS",
  M01: "NAVY_SUIT",
  M04: "CHARCOAL_SUIT",
  M05: "WHITE_SHIRT",
  M11: "PRINT_SHIRT",
  M13: "KNIT_POLO",
  K01: "KIDS_TIERED_DRESS",
  K02: "KIDS_WHITE_SUIT",
};

export const imageForProduct = (
  id: string,
  fallbackLabel?: string
): { front: string; back: string } => {
  const assigned = PAIR_ASSIGNMENT[id];
  if (assigned) {
    const pair = IMAGE_PAIRS[assigned];
    return { front: pair.front, back: pair.back };
  }
  const ph = placeholder(600, 930, fallbackLabel ? `MODERNO ${fallbackLabel}` : "MODERNO");
  return { front: ph, back: ph };
};
