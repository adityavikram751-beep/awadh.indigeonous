import type { Metadata } from "next";
import { TemplesDirectory } from "@/components/TemplesDirectory";

export const metadata: Metadata = {
  title: "Sacred Temples of Awadh — Awadh",
  description:
    "Explore famous Hindu temples across Ayodhya, Lucknow, Naimisharanya, and Barabanki with complete history, aarti timings, and visitor guides.",
};

export default function TemplesPage() {
  return (
    <div className="bg-[#FAF6F0]">
      <section className="bg-[#F3ECE1] border-b border-[#E5D8C5] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
            अवध के पावन मंदिर • Pilgrim Directory
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#231A14] leading-tight">
            Famous Temples of Awadh
          </h1>
          <p className="text-base text-[#614F42] mt-3 max-w-2xl leading-relaxed">
            A curated spiritual guide to the revered shrines of Ayodhya, Lucknow,
            Naimisharanya, and Barabanki. Select any temple card for its full history,
            aarti timings, festivals, and travel directions.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <TemplesDirectory />
      </section>
    </div>
  );
}
