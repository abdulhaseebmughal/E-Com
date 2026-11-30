import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { FadeSlider } from "../components/FadeSlider";
import { PageMeta } from "../components/PageMeta";
import { Breadcrumb } from "../components/SectionTitle";
import { SmartImage } from "../components/SmartImage";
import { BLOG_POSTS } from "../data/content";
import { cn } from "../lib/utils";

const SLIDER_IMAGES = BLOG_POSTS.map((p) => p.cover);
/** The second card opens on its own post image and cycles through all four. */
const SLIDER_ORDER = [1, 2, 3, 0].map((i) => SLIDER_IMAGES[i]);

export function Blog() {
  return (
    <>
      <PageMeta title="Blog" description="Fashion news and stories from MODERNO." />

      <div className="border-b border-line">
        <div className="flex h-11 items-center justify-center bg-white px-5">
          <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Blog" }]} />
        </div>
      </div>

      <div className="border-b border-line">
        <div className="px-5 py-8 md:px-[30px] md:py-[34px]">
          <h1 className="text-[26px] font-medium uppercase leading-none tracking-[-0.01em] md:text-[26px]">Blog</h1>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((post, i) => (
          <article
            key={post.slug}
            className={cn("flex flex-col border-b border-line bg-white sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0")}
          >
            <div className="relative aspect-[640/343] w-full">
              {i === 1 ? (
                <FadeSlider images={SLIDER_ORDER} alt="Blog images" className="h-full w-full" />
              ) : (
                <Link to={`/blog/${post.slug}`} className="group absolute inset-0 block overflow-hidden" aria-label={post.title}>
                  <SmartImage
                    src={post.cover}
                    alt={post.title}
                    wrapperClassName="absolute inset-0"
                    imgClassName="transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    eager={i < 3}
                  />
                  {post.category === "Promo" && (
                    <span className="absolute left-1/2 top-1/2 flex h-[100px] w-[100px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:scale-105">
                      <Play size={22} fill="currentColor" strokeWidth={0} />
                    </span>
                  )}
                </Link>
              )}
            </div>
            <div className="flex flex-1 flex-col px-5 pb-8 pt-8 md:px-[30px]">
              <span className="self-start border border-line px-2 py-[7px] text-[10px] font-semibold uppercase leading-none tracking-wide2 text-muted">
                {post.date}
              </span>
              <h2 className="mt-5 text-[22px] font-medium leading-[1.25] md:text-[24px]">
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="mt-4 flex-1 text-[13px] leading-[1.65] text-muted">{post.excerpt}</p>
              <p className="mt-10 text-[11px] font-medium uppercase">{post.category}</p>
              <Link
                to={`/blog/${post.slug}`}
                className="group mt-4 flex items-center gap-2 text-[12px] font-semibold uppercase"
              >
                Read more
                <ArrowRight size={13} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
