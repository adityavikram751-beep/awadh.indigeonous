"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { temples } from "@/data/temples";
import { TempleCard } from "./TempleCard";

const districts = ["All", "Ayodhya", "Sultanpur", "Lucknow", "Naimisharanya", "Barabanki"] as const;

export function HomeTemplesSection() {
  const [selected, setSelected] = useState<(typeof districts)[number]>("All");

  const filtered =
    selected === "All"
      ? temples.slice(0, 6)
      : temples.filter((t) => t.district === selected);

  return (
    <section id="temples" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
            पावन तीर्थ • Sacred Heritage of Awadh
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#231A14] leading-[1.08]">
            Revered Temples of Awadh
          </h2>
          <p className="text-sm sm:text-base text-[#614F42] mt-3 leading-relaxed">
            Click any temple card below to explore its complete history, architectural grace,
            daily aarti schedule, festivals, and travel guide.
          </p>
        </div>

        <Link
          href="/temples"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#9B2C25] hover:text-[#7A201B] transition-colors shrink-0"
        >
          View all {temples.length} temples
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Filter chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
        {districts.map((district) => {
          const active = selected === district;
          return (
            <button
              key={district}
              onClick={() => setSelected(district)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all cursor-pointer border ${
                active
                  ? "bg-[#231A14] text-[#FAF6F0] border-[#231A14]"
                  : "bg-[#F3ECE1] text-[#4E3F34] border-[#E5D8C5] hover:border-[#B48A3E] hover:text-[#231A14]"
              }`}
            >
              {district === "All" ? "All Districts" : district}
            </button>
          );
        })}
      </div>

      {/* Temple Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
        {filtered.map((temple) => (
          <TempleCard key={temple.slug} temple={temple} />
        ))}
      </div>
    </section>
  );
}
