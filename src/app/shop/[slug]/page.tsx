import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Star } from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found — Awadh" };
  return {
    title: `${product.name} — Awadh Pooja Shop`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="bg-[#FAF6F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#766253] hover:text-[#9B2C25] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Pooja Shop
        </Link>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <ProductDetailClient product={product} />
      </section>

      {/* Deep Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-[#E5D8C5]">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-white border border-[#E5D8C5]">
            <h2 className="font-serif text-2xl font-semibold text-[#231A14] mb-4">
              About This Item
            </h2>
            <div className="space-y-3 text-sm text-[#4E3F34] leading-relaxed">
              {product.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5D8C5]">
            <h2 className="font-serif text-2xl font-semibold text-[#231A14] mb-4">
              What’s Inside the Box
            </h2>
            <ul className="space-y-2.5 text-sm text-[#4E3F34]">
              {product.whatsInside.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#2F523A] mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E5D8C5]">
            <h2 className="font-serif text-2xl font-semibold text-[#231A14] mb-4">
              Usage &amp; Care Vidhi
            </h2>
            <ol className="space-y-2.5 text-sm text-[#4E3F34] list-decimal list-inside">
              {product.howToUse.map((step, i) => (
                <li key={i} className="leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <h2 className="font-serif text-3xl font-semibold text-[#231A14] mb-6">
          Devotee Reviews
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {product.reviews.map((review) => (
            <div
              key={review.id}
              className="p-6 rounded-2xl bg-white border border-[#E5D8C5]"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-[#C56B1F] fill-[#C56B1F]" />
                  ))}
                </div>
                <span className="text-[11px] text-[#766253]">{review.date}</span>
              </div>
              <p className="text-sm text-[#4E3F34] leading-relaxed">{review.comment}</p>
              <div className="mt-4 pt-3 border-t border-[#F0E6D8]">
                <p className="text-sm font-semibold text-[#231A14]">{review.author}</p>
                <p className="text-xs text-[#766253]">{review.city}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-[#F3ECE1] border-t border-[#E5D8C5] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14] mb-8">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
