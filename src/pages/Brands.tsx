import { Link } from "react-router-dom";
import { BrandMark } from "../components/BrandMark";
import { ContentArea } from "../components/ContentArea";
import { PageMeta } from "../components/PageMeta";
import { Reveal } from "../components/Reveal";
import { Breadcrumb } from "../components/SectionTitle";
import { BRAND_DIRECTORY, BRANDS_CONTENT } from "../data/content";

export function Brands() {
  return (
    <>
      <PageMeta title="Brands" description="Shop MODERNO by designer — from Prada and Valentino to Frame and Zella." />

      <div className="border-b border-line">
        <div className="flex h-12 items-center justify-center px-5">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Brands" }]} />
        </div>
      </div>
      <div className="border-b border-line px-5 py-8 text-center md:py-10">
        <h1 className="text-[26px] font-bold uppercase leading-none tracking-[0.02em] md:text-[32px]">Brands</h1>
      </div>

      <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-10 md:py-20" aria-label="All brands">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:gap-y-20">
          {BRAND_DIRECTORY.map((brand, i) => (
            <li key={brand.name}>
              <Reveal delay={(i % 6) * 60}>
                <Link
                  to={`/shop?brand=${encodeURIComponent(brand.filter)}`}
                  className="group flex flex-col items-center text-center"
                  aria-label={`Shop ${brand.name}`}
                >
                  <span className="flex h-[72px] w-full items-center justify-center overflow-hidden transition-transform duration-500 ease-out group-hover:-translate-y-1">
                    <span className="inline-block origin-center scale-[0.75] sm:scale-[0.85] lg:scale-[0.78] xl:scale-100">
                      <BrandMark brand={brand} className="transition-opacity duration-300 group-hover:opacity-70" />
                    </span>
                  </span>
                  <span className="mt-4 text-[14px] text-ink/75 transition-colors duration-300 group-hover:text-coral md:text-[15px]">
                    {brand.name}
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <ContentArea content={BRANDS_CONTENT} />
    </>
  );
}
