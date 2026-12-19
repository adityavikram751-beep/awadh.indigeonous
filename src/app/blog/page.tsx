import type { Metadata } from "next";
import { BlogExplorer } from "@/components/BlogExplorer";

export const metadata: Metadata = {
  title: "Blog & Spiritual Journal — Awadh",
  description:
    "Read pilgrimage guides, Awadh temple histories, daily pooja tips, Ramcharitmanas reflections, and articles on pure rituals.",
};

export default function BlogPage() {
  return (
    <div className="bg-[#FAF6F0]">
      <section className="bg-[#F3ECE1] border-b border-[#E5D8C5] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
            अवध ज्ञान पत्रिका • Spiritual Journal &amp; Blog
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#231A14] leading-tight">
            Stories, Guides &amp; Sacred Wisdom
          </h1>
          <p className="text-base text-[#614F42] mt-3 max-w-2xl leading-relaxed">
            Thoughtful articles on Awadh’s revered temples, morning pilgrimage routes,
            Ramcharitmanas traditions, and setting up a calm, pure home mandir. Click any card
            to read the full article.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <BlogExplorer />
      </section>
    </div>
  );
}
