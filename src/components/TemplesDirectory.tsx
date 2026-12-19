"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { temples } from "@/data/temples";
import { TempleCard } from "./TempleCard";

const districts = ["All", "Ayodhya", "Sultanpur", "Lucknow", "Naimisharanya", "Barabanki"] as const;

export function TemplesDirectory() {
  const [district, setDistrict] = useState<(typeof districts)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return temples.filter((t) => {
      const matchDistrict = district === "All" || t.district === district;
      const matchQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.hindiName.includes(query.trim()) ||
        t.city.toLowerCase().includes(q) ||
        t.deity.toLowerCase().includes(q);
      return matchDistrict && matchQuery;
    });
  }, [district, query]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {districts.map((d) => {
            const active = district === d;
            return (
              <button
                key={d}
                onClick={() => setDistrict(d)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border cursor-pointer ${
                  active
                    ? "bg-[#231A14] text-[#FAF6F0] border-[#231A14]"
                    : "bg-white text-[#4E3F34] border-[#E5D8C5] hover:border-[#B48A3E]"
                }`}
              >
                {d === "All" ? `All (${temples.length})` : d}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#766253] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search temple, deity, or city..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white border border-[#DFD2BE] text-sm text-[#231A14] placeholder:text-[#766253] focus:outline-none focus:border-[#9B2C25]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-white border border-[#E5D8C5]">
          <p className="font-serif text-2xl text-[#231A14]">No temples matched your search</p>
          <p className="text-sm text-[#766253] mt-1">Try searching for Ayodhya, Hanuman, Shiva, or Lucknow.</p>
          <button
            onClick={() => {
              setQuery("");
              setDistrict("All");
            }}
            className="mt-5 px-5 py-2.5 rounded-full bg-[#9B2C25] text-white text-sm font-medium cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filtered.map((temple) => (
            <TempleCard key={temple.slug} temple={temple} />
          ))}
        </div>
      )}
    </div>
  );
}
