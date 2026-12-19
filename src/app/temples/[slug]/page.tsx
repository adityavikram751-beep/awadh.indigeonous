import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Star,
  Landmark,
  TrainFront,
  Plane,
  Car,
  Sparkles,
  CheckCircle2,
  Calendar,
  Compass,
} from "lucide-react";
import { getTempleBySlug, temples } from "@/data/temples";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { TempleCard } from "@/components/TempleCard";

export function generateStaticParams() {
  return temples.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const temple = getTempleBySlug(slug);
  if (!temple) return { title: "Temple Not Found — Awadh" };
  return {
    title: `${temple.name} (${temple.city}) — Awadh`,
    description: temple.shortDescription,
  };
}

export default async function TempleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const temple = getTempleBySlug(slug);
  if (!temple) notFound();

  const relatedProducts = products.filter((p) =>
    temple.relatedProductSlugs.includes(p.slug)
  );
  const otherTemples = temples.filter((t) => t.slug !== temple.slug).slice(0, 3);

  return (
    <div className="bg-[#FAF6F0]">
      {/* Hero Banner */}
      <section className="relative min-h-[56vh] flex items-end bg-[#1E1611] overflow-hidden">
        <img
          src={temple.image}
          alt={temple.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1611]/92 via-[#1E1611]/45 to-[#1E1611]/25" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 w-full">
          <Link
            href="/temples"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#E7D5AD] hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            All Awadh Temples
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="px-3 py-1 rounded-full bg-[#C56B1F] text-white text-xs font-semibold">
              {temple.district}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF6F0]/15 backdrop-blur-sm border border-[#FAF6F0]/30 text-[#FAF6F0] text-xs font-semibold">
              <Star className="w-3.5 h-3.5 text-[#E7D5AD] fill-[#E7D5AD]" />
              {temple.rating.toFixed(1)} ({temple.reviewsCount.toLocaleString("en-IN")} reviews)
            </span>
          </div>

          <p className="font-deva text-base sm:text-lg text-[#E7D5AD] mb-1">
            {temple.hindiName}
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#FAF6F0] leading-tight max-w-4xl">
            {temple.name}
          </h1>
          <p className="text-base sm:text-lg text-[#EAE0D2] mt-3 max-w-2xl leading-relaxed">
            {temple.tagline}
          </p>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="bg-[#F3ECE1] border-b border-[#E5D8C5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="flex items-start gap-3">
            <Sparkles className="w-4 h-4 text-[#9B2C25] mt-1 shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#766253] font-semibold">Presiding Deity</p>
              <p className="text-sm font-semibold text-[#231A14]">{temple.deity}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-4 h-4 text-[#C56B1F] mt-1 shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#766253] font-semibold">Darshan Hours</p>
              <p className="text-sm font-semibold text-[#231A14]">{temple.openHours}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Landmark className="w-4 h-4 text-[#B48A3E] mt-1 shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#766253] font-semibold">Era &amp; Heritage</p>
              <p className="text-sm font-semibold text-[#231A14]">{temple.builtEra}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="w-4 h-4 text-[#9B2C25] mt-1 shrink-0" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#766253] font-semibold">Location</p>
              <p className="text-sm font-semibold text-[#231A14]">{temple.city}, UP</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Detailed Narrative */}
          <div className="lg:col-span-8 space-y-12">
            {/* History */}
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
                इतिहास एवं परंपरा • Sacred History
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14] mb-4">
                Story &amp; Spiritual Lineage
              </h2>
              <div className="space-y-4 text-[15.5px] text-[#4E3F34] leading-relaxed">
                {temple.history.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Significance */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#F3ECE1] border border-[#E5D8C5]">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231A14] mb-4">
                Why Devotees Revere This Shrine
              </h2>
              <ul className="space-y-3">
                {temple.significance.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#4E3F34]">
                    <CheckCircle2 className="w-4 h-4 text-[#9B2C25] mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture Highlights */}
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231A14] mb-2">
                Architectural Highlights
              </h2>
              <p className="text-sm text-[#766253] mb-5">{temple.architectureStyle}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {temple.highlights.map((highlight, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-white border border-[#E5D8C5] flex items-start gap-3 text-sm text-[#4E3F34]"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#F6E7D4] text-[#9B2C25] text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="leading-snug">{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* How to Reach */}
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231A14] mb-5">
                How to Reach
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-[#E5D8C5]">
                  <TrainFront className="w-5 h-5 text-[#9B2C25] mb-3" />
                  <h3 className="font-semibold text-sm text-[#231A14] mb-1.5">By Rail</h3>
                  <p className="text-xs text-[#614F42] leading-relaxed">{temple.howToReach.rail}</p>
                </div>
                <div className="p-5 rounded-2xl bg-white border border-[#E5D8C5]">
                  <Plane className="w-5 h-5 text-[#C56B1F] mb-3" />
                  <h3 className="font-semibold text-sm text-[#231A14] mb-1.5">By Air</h3>
                  <p className="text-xs text-[#614F42] leading-relaxed">{temple.howToReach.air}</p>
                </div>
                <div className="p-5 rounded-2xl bg-white border border-[#E5D8C5]">
                  <Car className="w-5 h-5 text-[#B48A3E] mb-3" />
                  <h3 className="font-semibold text-sm text-[#231A14] mb-1.5">By Road</h3>
                  <p className="text-xs text-[#614F42] leading-relaxed">{temple.howToReach.road}</p>
                </div>
              </div>
            </div>

            {/* Visitor Tips */}
            <div className="p-6 rounded-2xl bg-white border border-[#E5D8C5]">
              <h2 className="font-serif text-2xl font-semibold text-[#231A14] mb-4">
                Thoughtful Pilgrim Tips
              </h2>
              <ul className="space-y-2.5 text-sm text-[#4E3F34]">
                {temple.visitorTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Compass className="w-4 h-4 text-[#C56B1F] mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sticky Sidebar: Aarti Timings & Festivals */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-white border border-[#E5D8C5] overflow-hidden sticky top-28">
              <div className="bg-[#231A14] text-[#FAF6F0] px-6 py-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#E7D5AD] font-semibold">
                  दैनिक आरती • Daily Schedule
                </p>
                <h2 className="font-serif text-2xl font-semibold mt-0.5">
                  Aarti &amp; Darshan Timings
                </h2>
              </div>

              <div className="divide-y divide-[#F0E6D8] px-6 py-2">
                {temple.aartiTimings.map((aarti, idx) => (
                  <div key={idx} className="py-3.5 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#231A14]">{aarti.name}</p>
                      {aarti.note && (
                        <p className="text-[11px] text-[#766253] mt-0.5">{aarti.note}</p>
                      )}
                    </div>
                    <span className="text-xs font-semibold text-[#9B2C25] bg-[#F6E7D4] px-2.5 py-1 rounded-full shrink-0">
                      {aarti.time}
                    </span>
                  </div>
                ))}
              </div>

              <div className="px-6 py-5 bg-[#F3ECE1]/60 border-t border-[#E5D8C5] space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#766253] flex items-center gap-1.5 mb-2">
                    <Calendar className="w-3.5 h-3.5 text-[#9B2C25]" />
                    Major Festivals
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {temple.majorFestivals.map((fest) => (
                      <span
                        key={fest}
                        className="px-2.5 py-1 rounded-full bg-white border border-[#DFD2BE] text-[11px] font-medium text-[#4E3F34]"
                      >
                        {fest}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#DFD2BE] text-xs text-[#614F42] space-y-1">
                  <p><strong className="text-[#231A14]">Address:</strong> {temple.address}</p>
                  <p><strong className="text-[#231A14]">Entry:</strong> {temple.entryFee}</p>
                  <p><strong className="text-[#231A14]">Coordinates:</strong> {temple.coordinates}</p>
                </div>

                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center py-3 px-4 rounded-full bg-[#9B2C25] hover:bg-[#7A201B] text-white text-xs font-semibold tracking-wide transition-colors"
                >
                  Request Pilgrimage Assistance
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Pooja Essentials */}
      {relatedProducts.length > 0 && (
        <section className="bg-[#F3ECE1] border-y border-[#E5D8C5] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-1">
                  Recommended Offerings
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14]">
                  Pooja Essentials for Your Home Altar
                </h2>
              </div>
              <Link href="/shop" className="text-sm font-semibold text-[#9B2C25] hover:underline">
                Visit Shop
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

      {/* Explore More Temples */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14] mb-8">
          Explore More Sacred Temples in Awadh
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {otherTemples.map((t) => (
            <TempleCard key={t.slug} temple={t} />
          ))}
        </div>
      </section>
    </div>
  );
}
