import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { PageMeta } from "../components/PageMeta";
import { Breadcrumb } from "../components/SectionTitle";
import { SmartImage } from "../components/SmartImage";
import { BLOG_POSTS, blogBySlug } from "../data/content";
import { useStore } from "../store/useStore";
import { NotFound } from "./NotFound";

export function BlogPost() {
  const { slug = "" } = useParams();
  const post = blogBySlug(slug);
  const toast = useStore((s) => s.toast);

  if (!post) return <NotFound />;

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast("Link copied to clipboard.");
    } catch {
      toast("Could not copy the link.", "error");
    }
  };

  return (
    <>
      <PageMeta title={post.title} description={post.excerpt} />

      <div className="border-y border-line bg-panel">
        <div className="mx-auto flex h-11 max-w-site items-center px-5">
          <Breadcrumb
            items={[
              { label: "Home", to: "/" },
              { label: "Blog", to: "/blog" },
              { label: post.category },
            ]}
          />
        </div>
      </div>

      <article className="mx-auto max-w-site px-5 pb-20 pt-10 md:pt-14">
        <header className="mx-auto max-w-copy text-center">
          <div className="flex items-center justify-center gap-3 text-[9px] font-semibold uppercase tracking-wide2">
            <span>{post.category}</span>
            <span className="text-muted">{post.date}</span>
            <span className="text-muted">{post.readTime}</span>
          </div>
          <h1 className="mt-5 text-[32px] font-medium leading-[1.1] tracking-[-0.02em] md:text-[46px]">
            {post.title}
          </h1>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-wide2 text-muted">
            By {post.author}
          </p>
        </header>

        <div className="mx-auto mt-10 max-w-[1100px]">
          <SmartImage
            src={post.cover}
            alt={post.title}
            wrapperClassName="aspect-[16/9] w-full"
            eager
          />
        </div>

        <div className="mx-auto mt-12 max-w-copy">
          <div className="space-y-6">
            {post.body.map((paragraph, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "text-[16px] leading-[1.9] text-ink"
                    : "text-[13px] leading-[1.95] text-muted"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-y border-line py-5">
            <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-wide2">
              <span className="text-muted">Share</span>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-coral"
              >
                Facebook
              </a>
              <a
                href={`https://x.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-coral"
              >
                X
              </a>
              <button type="button" onClick={copyLink} className="hover:text-coral">
                Copy link
              </button>
            </div>
            <Link
              to="/blog"
              className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-label hover:text-coral"
            >
              <ArrowLeft size={13} strokeWidth={1.5} /> All stories
            </Link>
          </div>
        </div>
      </article>

      <section className="border-t border-line px-5 py-16">
        <div className="mx-auto max-w-site">
          <h2 className="text-[26px] font-medium uppercase tracking-[0.04em] md:text-[30px]">
            Related stories
          </h2>
          <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-3">
            {related.map((item) => (
              <article key={item.slug} className="group">
                <Link to={`/blog/${item.slug}`} className="block overflow-hidden">
                  <SmartImage
                    src={item.cover}
                    alt={item.title}
                    wrapperClassName="aspect-[900/640] w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </Link>
                <p className="mt-4 text-[9px] font-semibold uppercase tracking-wide2 text-ink">
                  {item.category}
                </p>
                <h3 className="mt-2 text-[17px] font-medium leading-snug">
                  <Link to={`/blog/${item.slug}`} className="hover:text-coral">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
