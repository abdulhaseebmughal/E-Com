import { MessagesSquare, Package, Percent } from "lucide-react";
import { PageMeta } from "../components/PageMeta";
import { NewsSlider } from "../components/NewsSlider";
import { Reveal } from "../components/Reveal";
import { Breadcrumb } from "../components/SectionTitle";
import { SmartImage } from "../components/SmartImage";
import { BLOG_POSTS } from "../data/content";

const ABOUT_DIR = "/about%20us";

const MISSION = [
  "At our fashion online store our mission is to provide our customers with a seamless shopping experience that is both easy and enjoyable. We are committed to offering the latest fashion trends and high quality products and exceptional customer service.",
  "We believe that fashion is a form of self expression and that everyone should have access to stylish and affordable clothing. That is why we strive to offer a diverse range of products that cater to all styles and sizes and budgets.",
  "As a responsible fashion retailer we are also committed to sustainable and ethical practices. We work with brands that share our values and are dedicated to reducing their environmental impact and promoting fair labor practices.",
  "Our mission is to not only provide our customers with stylish and affordable fashion but to also make a positive impact on the world around us. We hope to inspire our customers to express themselves through fashion while making conscious choices that benefit both themselves and the planet.",
];

const BOUTIQUE = [
  "Our fashion boutique where we offer a carefully curated selection of fashion items to help you create your own unique style. Our boutique is designed to cater to fashion forward individuals who are looking for high quality clothing and accessories that stand out from the crowd.",
  "At our boutique we believe that fashion is an art form and that everyone deserves to express themselves through their clothing. That is why we offer a diverse range of products that cater to all styles from chic and classic to edgy and bold.",
  "We are passionate about fashion and are dedicated to providing our customers with a personalized shopping experience. Our team of fashion experts is always on hand to offer styling advice and help you find the perfect pieces to elevate your wardrobe.",
  "As a boutique we also value the importance of sustainability and ethical practices in the fashion industry. We are committed to working with brands that share our values and prioritize ethical production and sustainable materials.",
];

const FEATURES = [
  { Icon: Package, label: "Free and fast shipping" },
  { Icon: Percent, label: "Every Friday big discounts" },
  { Icon: MessagesSquare, label: "24/7 online support" },
];

const sectionTitle = "text-[19px] font-medium uppercase leading-none";
const copy = "space-y-4 text-[13px] leading-[1.75] text-muted";

export function About() {
  return (
    <>
      <PageMeta title="About us" description="Our mission and our boutique." />

      <div className="border-b border-line">
        <div className="flex h-11 items-center justify-center px-5">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "About us" }]} />
        </div>
      </div>
      <div className="border-b border-line">
        <div className="px-5 py-8 text-center md:py-[34px]">
          <h1 className="text-[26px] font-medium uppercase leading-none tracking-[-0.01em]">About us</h1>
        </div>
      </div>

      <div className="mx-auto max-w-[1170px] px-5 py-14 md:py-[50px]">
        <section className="grid items-start gap-10 lg:grid-cols-2 lg:gap-[50px]">
          <Reveal className="pt-0 lg:pt-[2px]">
            <h2 className={sectionTitle}>Our mission</h2>
            <div className={`mt-[34px] ${copy}`}>
              {MISSION.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative aspect-[500/385] w-full border border-ink">
              <SmartImage
                src={`${ABOUT_DIR}/moderno-2310724532.jpg`}
                alt="Marcus Sholz CEO"
                wrapperClassName="absolute inset-0"
                imgClassName="object-[center_22%]"
                eager
              />
              <div className="absolute bottom-6 right-6 text-right">
                <p className="text-[13px] font-medium uppercase leading-tight">Marcus Sholz</p>
                <p className="mt-2 text-[10px] font-medium uppercase leading-none">CEO</p>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="mt-14 grid items-start gap-10 md:mt-[50px] lg:grid-cols-2 lg:gap-[50px]">
          <Reveal className="order-2 lg:order-1">
            <div className="relative aspect-[500/408] w-full border border-ink">
              <SmartImage
                src={`${ABOUT_DIR}/moderno-2844197659.jpg`}
                alt="Clothes on a rail beside pampas grass"
                wrapperClassName="absolute inset-0"
              />
            </div>
          </Reveal>
          <Reveal delay={100} className="order-1 pt-0 lg:order-2 lg:pt-[2px]">
            <h2 className={sectionTitle}>Our boutique</h2>
            <div className={`mt-[34px] ${copy}`}>
              {BOUTIQUE.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="mt-16 grid gap-10 text-center sm:grid-cols-3 md:mt-[60px]">
          {FEATURES.map(({ Icon, label }, i) => (
            <Reveal key={label} delay={i * 80} className="flex flex-col items-center">
              <Icon size={26} strokeWidth={1} className="text-coral" aria-hidden="true" />
              <p className="mt-4 text-[14px] font-medium uppercase">{label}</p>
            </Reveal>
          ))}
        </section>

        <section className="mt-16 md:mt-[70px]">
          <h2 className="text-center text-[19px] font-medium uppercase leading-none">Our latest news</h2>
          <div className="mt-10">
            <NewsSlider
              posts={BLOG_POSTS}
              imageFor={(post) => post.cover.replace("/blogs/", `${ABOUT_DIR}/`)}
            />
          </div>
        </section>
      </div>
    </>
  );
}
