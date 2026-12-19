import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, CheckCircle2, Quote, BookOpen } from "lucide-react";
import { blogPosts, getBlogBySlug } from "@/data/blogs";
import { products } from "@/data/products";
import { BlogCard } from "@/components/BlogCard";
import { ProductCard } from "@/components/ProductCard";
import { BlogShareButton } from "@/components/BlogShareButton";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "Article Not Found — Awadh" };
  return {
    title: `${post.title} — Awadh Blog`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const relatedProducts = products.filter((p) =>
    post.relatedProductSlugs.includes(p.slug)
  );
  const morePosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="bg-[#FAF6F0]">
      {/* Hero Banner */}
      <section className="relative min-h-[50vh] flex items-end bg-[#1E1611] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1611]/92 via-[#1E1611]/55 to-[#1E1611]/25" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E7D5AD] hover:text-white transition-colors mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            All Blog Articles
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="px-3 py-1 rounded-full bg-[#C56B1F] text-white text-xs font-semibold">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0]/15 backdrop-blur-sm border border-[#FAF6F0]/30 text-[#FAF6F0] text-xs">
              <Calendar className="w-3.5 h-3.5 text-[#E7D5AD]" />
              {post.publishedDate}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6F0]/15 backdrop-blur-sm border border-[#FAF6F0]/30 text-[#FAF6F0] text-xs">
              <Clock className="w-3.5 h-3.5 text-[#E7D5AD]" />
              {post.readTime}
            </span>
          </div>

          <p className="font-deva text-base text-[#E7D5AD] mb-1.5">{post.hindiTitle}</p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold text-[#FAF6F0] leading-[1.08]">
            {post.title}
          </h1>
        </div>
      </section>

      {/* Author & Share Strip */}
      <div className="bg-[#F3ECE1] border-b border-[#E5D8C5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#231A14] text-[#E7D5AD] flex items-center justify-center font-serif text-lg font-semibold shrink-0">
              {post.author.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-semibold text-[#231A14]">{post.author}</p>
              <p className="text-xs text-[#766253]">{post.authorRole}</p>
            </div>
          </div>
          <BlogShareButton title={post.title} />
        </div>
      </div>

      {/* Article Body */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-10">
        <p className="font-serif text-2xl sm:text-[26px] text-[#3A2C23] leading-relaxed">
          {post.excerpt}
        </p>

        {post.quote && (
          <blockquote className="p-6 sm:p-8 rounded-2xl bg-[#F3ECE1] border-l-4 border-[#9B2C25]">
            <Quote className="w-6 h-6 text-[#B48A3E] mb-2" />
            <p className="font-serif text-2xl sm:text-[26px] italic text-[#231A14] leading-snug">
              “{post.quote.text}”
            </p>
            <footer className="text-xs font-semibold uppercase tracking-wider text-[#766253] mt-3">
              — {post.quote.attribution}
            </footer>
          </blockquote>
        )}

        <div className="space-y-10">
          {post.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14] leading-tight">
                {section.heading}
              </h2>
              <div className="space-y-4 text-[16.5px] text-[#4E3F34] leading-[1.82]">
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
              {section.bulletPoints && (
                <ul className="mt-3 p-5 rounded-2xl bg-white border border-[#E5D8C5] space-y-2.5">
                  {section.bulletPoints.map((pt, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[#4E3F34]">
                      <CheckCircle2 className="w-4 h-4 text-[#C56B1F] mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Key Takeaways Box */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#231A14] text-[#FAF6F0]">
          <div className="flex items-center gap-2 text-[#E7D5AD] text-xs font-semibold uppercase tracking-[0.16em] mb-3">
            <BookOpen className="w-4 h-4" />
            Key Takeaways
          </div>
          <h3 className="font-serif text-2xl sm:text-3xl font-semibold mb-4">
            Practical Notes for Your Visit or Practice
          </h3>
          <ul className="space-y-3">
            {post.takeaways.map((tip, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-[#EAE0D2] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#E7D5AD] mt-0.5 shrink-0" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>

      {/* Related Pooja Essentials */}
      {relatedProducts.length > 0 && (
        <section className="bg-[#F3ECE1] border-y border-[#E5D8C5] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-1">
                  Mentioned in This Story
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14]">
                  Authentic Pooja Essentials
                </h2>
              </div>
              <Link href="/shop" className="text-sm font-semibold text-[#9B2C25] hover:underline">
                View Shop
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* More Blog Posts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14]">
            Continue Reading
          </h2>
          <Link href="/blog" className="text-sm font-semibold text-[#9B2C25] hover:underline">
            All Articles
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {morePosts.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
