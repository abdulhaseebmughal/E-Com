import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ProductCarousel, ReviewCarousel } from "../components/Carousel";
import { Marquee } from "../components/Marquee";
import { PageMeta } from "../components/PageMeta";
import { Reveal } from "../components/Reveal";
import { SectionTitle } from "../components/SectionTitle";
import { SmartImage } from "../components/SmartImage";
import { ASSETS } from "../data/assets";
import {
  BRAND_WORDMARKS,
  COLLECTION_BANNERS,
  REVIEWS,
  type CollectionSlide,
} from "../data/content";
import { BIG_SALES, type Category } from "../data/products";
import { CATEGORIES } from "../data/site";
import { cn } from "../lib/utils";

const SLIDES = [
  {
    headline: "New Suits for Men",
    body: "Elevate your wardrobe with the new mens suits collection, featuring timeless designs with a modern twist. Crafted from premium fabrics, this collection offers a range of colors and fits to suit any occasion. Make a statement with sleek and sophisticated style.",
    cta: "Shop now",
    to: "/shop?category=men",
    image: ASSETS.hero,
    imgClass: "object-[center_30%]",
    eager: true,
  },
  {
    headline: "Summer Collection",
    body: "Introducing the new fashion summer collection, featuring bold and bright colors, playful prints, and comfortable yet stylish pieces perfect for any occasion. From oversized blazer dresses to monochromatic denim pieces, this collection has something for everyone.",
    cta: "Shop now",
    to: "/shop?category=women",
    image: ASSETS.heroSpring,
    imgClass: "object-[60%_center]",
    eager: false,
  },
  {
    headline: "Spring Essentials",
    body: "Discover light knits, open textures and soft neutral tones made for longer days. Effortless dresses and relaxed layers designed to move with you, from sunny afternoons to warm evenings out.",
    cta: "Shop now",
    to: "/shop?sort=newest",
    image: ASSETS.heroEvening,
    imgClass: "object-[30%_center]",
    eager: false,
  },
];

function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[index];

  return (
    <section
      aria-label="New season"
      className="relative grid overflow-hidden border-b border-line bg-white lg:h-[calc(100vh-112px)] lg:max-h-[900px] lg:min-h-[560px] lg:grid-cols-[1fr_2fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="order-2 flex flex-col justify-center px-6 pb-12 pt-10 sm:px-10 md:px-12 lg:order-1 lg:pb-16 lg:pl-[70px] lg:pr-10 lg:pt-16">
        <div key={index} className="animate-fadeUp">
          <h1 className="max-w-[420px] text-[40px] font-medium leading-[1.06] tracking-[-0.04em] sm:text-[52px] lg:text-[58px] xl:text-[66px]">
            {slide.headline}
          </h1>
          <p className="mt-6 max-w-[320px] text-[13px] leading-[1.6] text-ink/85 sm:text-[14px] lg:mt-8">
            {slide.body}
          </p>
          <Link
            to={slide.to}
            className="mt-8 inline-flex h-[50px] items-center justify-center border border-ink bg-ink px-[50px] text-[12px] font-semibold uppercase tracking-[0.02em] text-white transition-colors duration-300 hover:bg-white hover:text-ink"
          >
            {slide.cta}
          </Link>
        </div>

        <div className="mt-12 flex items-center lg:mt-20 xl:mt-24">
          <div className="flex items-center gap-2.5">
            {SLIDES.map((s, i) => (
              <button
                key={s.headline}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}: ${s.headline}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "flex h-3 w-3 items-center justify-center rounded-full border transition-colors",
                  i === index ? "border-ink" : "border-transparent bg-line hover:bg-muted"
                )}
              >
                {i === index && <span className="h-1.5 w-1.5 rounded-full bg-ink" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="relative order-1 h-[46svh] min-h-[280px] overflow-hidden bg-[#f3f3f3] sm:h-[56svh] lg:order-2 lg:h-auto">
        {SLIDES.map((s, i) => (
          <div
            key={s.headline}
            className={cn(
              "absolute inset-0 transition-[opacity,transform] duration-[1200ms] ease-out",
              i === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
            )}
            aria-hidden={i !== index}
          >
            <SmartImage
              src={s.image}
              alt={s.headline}
              wrapperClassName="absolute inset-0 h-full w-full"
              imgClassName={s.imgClass}
              eager={s.eager}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

const BANNER_INTERVAL = 5000;

function CollectionBanner({
  slides,
  delay,
  className,
}: {
  slides: CollectionSlide[];
  delay: number;
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const firstRun = useRef(true);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = () => setActiveIndex((i) => (i + 1) % slides.length);
    let interval: number | undefined;
    // Banners start staggered so they never all change at once, like the reference.
    const wait = firstRun.current ? BANNER_INTERVAL + delay : BANNER_INTERVAL;
    firstRun.current = false;
    const timeout = window.setTimeout(() => {
      next();
      interval = window.setInterval(next, BANNER_INTERVAL);
    }, wait);
    return () => {
      window.clearTimeout(timeout);
      if (interval) window.clearInterval(interval);
    };
  }, [paused, slides.length, delay]);

  const active = slides[activeIndex];

  return (
    <Link
      to={active.to}
      aria-label={`${active.title} — shop now`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={cn(
        "group relative block h-[300px] overflow-hidden bg-[#f3f3f3] sm:h-[340px] lg:h-[350px] xl:h-[360px]",
        className
      )}
    >
      {slides.map((s, i) => (
        <div
          key={s.title}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            i === activeIndex ? "opacity-100" : "opacity-0"
          )}
          aria-hidden="true"
        >
          <SmartImage
            src={s.image}
            alt=""
            wrapperClassName="absolute inset-0"
            imgClassName={cn(
              "transition-transform duration-[1200ms] ease-out group-hover:scale-105",
              s.imgClass
            )}
          />
        </div>
      ))}

      <span className="absolute inset-0 bg-black/15 transition-colors duration-500 group-hover:bg-white/[0.9]" />

      {slides.map((s, i) => (
        <span
          key={s.title}
          aria-hidden="true"
          className={cn(
            "absolute inset-0 flex flex-col items-center justify-between px-6 py-7 text-center transition-opacity duration-1000 ease-in-out md:py-8",
            i === activeIndex ? "opacity-100" : "opacity-0"
          )}
        >
          <span className="text-[12px] font-semibold uppercase tracking-[0.02em] text-white transition-colors duration-500 group-hover:text-ink md:text-[13px]">
            {s.eyebrow}
          </span>
          <span className="max-w-[300px] text-[30px] font-medium leading-[1.12] tracking-[-0.03em] text-white transition-colors duration-500 group-hover:text-coral md:text-[36px] xl:text-[40px]">
            {s.title}
          </span>
          <span className="text-[12px] font-semibold uppercase tracking-[0.02em] text-white transition-colors duration-500 group-hover:text-ink md:text-[13px]">
            Shop now
          </span>
        </span>
      ))}
    </Link>
  );
}

function CollectionBanners() {
  return (
    <div className="grid gap-px border-y border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
      {COLLECTION_BANNERS.map((slides, b) => (
        <CollectionBanner
          key={b}
          slides={slides}
          delay={b * 1600}
          className={b === COLLECTION_BANNERS.length - 1 ? "sm:col-span-2 lg:col-span-1" : undefined}
        />
      ))}
    </div>
  );
}

function BrandStatement() {
  return (
    <section className="relative overflow-hidden px-5 py-24 md:py-32 lg:py-36">
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center text-ink opacity-[0.08]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 600 720" fill="none" stroke="currentColor" strokeWidth="1" className="h-[90%] w-auto max-w-full">
          <path d="M304 74c-31 0-55 25-55 58 0 19 8 35 21 46-23 26-48 50-48 92 0 32 12 57 26 84 15 29 21 61 21 106 0 38-6 74-16 110h102c-10-36-16-72-16-110 0-45 6-77 21-106 14-27 26-52 26-84 0-42-25-66-48-92 13-11 21-27 21-46 0-33-24-58-55-58Z" />
          <path d="M249 132c-52-27-96 9-100 68-3 46 20 83 56 108" />
          <path d="M359 132c52-27 96 9 100 68 3 46-20 83-56 108" />
          <path d="M304 178c0 40-2 78-2 118M262 300c14 18 28 27 42 27s28-9 42-27" />
          <path d="M228 380c-12 70-18 150-18 240h188c0-90-6-170-18-240" />
          <path d="M252 620v46M356 620v46" />
          <path d="M300 64c14 0 25 11 25 25M300 64c-14 0-25 11-25 25" />
          <circle cx="300" cy="40" r="10" />
          <path d="M170 130c30-40 70-55 130-55s100 15 130 55" opacity="0.6" />
        </svg>
      </div>
      <Reveal className="relative z-10">
        <p className="mx-auto max-w-[980px] text-center text-[24px] font-normal leading-[1.55] tracking-[-0.02em] sm:text-[32px] sm:leading-[1.65] lg:text-[42px] lg:leading-[1.88]">
          We believe that every human deserves to feel beautiful and confident, and we are
          committed to providing you with the best quality and styles that will make you look and
          feel your best.
        </p>
      </Reveal>
    </section>
  );
}

function CategoryTiles() {
  return (
    <div className="grid grid-cols-2 gap-px border-y border-ink bg-ink lg:grid-cols-4">
      {CATEGORIES.map((cat) => (
        <Link
          key={cat.key}
          to={`/shop?category=${cat.key}`}
          className="group relative block h-[300px] overflow-hidden bg-[#f3f3f3] sm:h-[460px] lg:h-[580px] xl:h-[650px]"
        >
          <SmartImage
            src={ASSETS.categoryTiles[cat.key]}
            alt={cat.label}
            wrapperClassName="absolute inset-0"
            imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-white/0 transition-colors duration-500 group-hover:bg-white/[0.9]" />
          <span className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap bg-white px-5 py-3 text-[11px] font-medium uppercase tracking-[0.04em] text-ink transition-colors duration-500 group-hover:bg-transparent group-hover:text-coral sm:px-8 sm:text-[13px]">
            {cat.label}
          </span>
        </Link>
      ))}
    </div>
  );
}

const TABS: { key: Category; label: string }[] = [
  { key: "women", label: "Women" },
  { key: "men", label: "Men" },
  { key: "kids", label: "Kids" },
  { key: "accessories", label: "Accessories" },
];

export function Home() {
  const [tab, setTab] = useState<Category>("women");

  return (
    <>
      <PageMeta
        title="Luxury Fashion Store"
        description="MODERNO — a considered edit of luxury fashion for women, men, kids and accessories. Free delivery over $500."
      />
      <HeroSlider />
      <Marquee />

      <section className="mx-auto max-w-site px-5 pb-7 pt-14 md:pt-16">
        <Reveal>
          <SectionTitle className="text-[22px] md:text-[24px]">Big Sales</SectionTitle>
          <div
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-10"
            role="tablist"
            aria-label="Big sales categories"
          >
            {TABS.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  "border-b-2 pb-2 text-[12px] font-medium uppercase tracking-[0.02em] transition-colors duration-300 md:text-[13px]",
                  tab === t.key
                    ? "border-ink text-ink"
                    : "border-transparent text-muted hover:text-ink"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      <div key={tab} className="animate-fadeIn">
        <ProductCarousel products={BIG_SALES[tab]} label={`Big sales — ${tab}`} />
      </div>

      <section className="mt-12 md:mt-14" aria-label="Collections">
        <CollectionBanners />
      </section>

      <BrandStatement />

      <section aria-label="Shop by category">
        <CategoryTiles />
      </section>

      <section className="px-5 pb-12 pt-16 md:pb-16 md:pt-20" aria-label="Reviews">
        <Reveal>
          <SectionTitle className="mb-10 text-[22px] md:mb-12 md:text-[24px]">Reviews</SectionTitle>
        </Reveal>
        <ReviewCarousel reviews={REVIEWS} />
      </section>

      <section className="pb-16 pt-8 md:pb-24 md:pt-10" aria-label="Brands">
        <ul className="mx-auto flex max-w-[1060px] flex-wrap items-center justify-center gap-x-10 gap-y-8 px-5 md:justify-between md:gap-x-8">
          {BRAND_WORDMARKS.map((brand) => (
            <li key={brand.label}>
              <Link
                to={brand.to}
                aria-label={`Shop ${brand.label}${brand.sub ? ` ${brand.sub}` : ""}`}
                className={cn(
                  "flex flex-col items-center whitespace-nowrap leading-none text-ink transition-colors duration-300 hover:text-coral",
                  brand.className
                )}
              >
                {brand.label}
                {brand.sub && (
                  <span className="mt-1 text-[6px] font-semibold tracking-[0.3em] md:text-[7px]">
                    {brand.sub}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
