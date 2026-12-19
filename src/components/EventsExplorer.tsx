"use client";

import React, { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { events } from "@/data/events";
import { useStore } from "@/context/StoreContext";
import { EventCard } from "./EventCard";

const categories = ["All", "Festival", "Katha", "Aarti", "Parikrama", "Seva"] as const;

export function EventsExplorer() {
  const { rsvps } = useStore();
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [city, setCity] = useState<string>("All");
  const [query, setQuery] = useState("");

  const cities = ["All", "Ayodhya", "Lucknow", "Naimisharanya", "Barabanki"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      const matchCat = category === "All" || e.category === category;
      const matchCity = city === "All" || e.city === city;
      const matchQ =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.hindiTitle.includes(query.trim()) ||
        e.venue.toLowerCase().includes(q);
      return matchCat && matchCity && matchQ;
    });
  }, [category, city, query]);

  return (
    <div>
      {/* Filter Controls */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E5D8C5] mb-10 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors border cursor-pointer ${
                    active
                      ? "bg-[#9B2C25] text-white border-[#9B2C25]"
                      : "bg-[#FAF6F0] text-[#4E3F34] border-[#E5D8C5] hover:border-[#9B2C25]/50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#766253] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search katha, aarti, venue..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#FAF6F0] border border-[#DFD2BE] text-sm text-[#231A14] placeholder:text-[#766253] focus:outline-none focus:border-[#9B2C25]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#F0E6D8]">
          <span className="text-xs font-semibold text-[#766253] mr-1">City:</span>
          {cities.map((c) => (
            <button
              key={c}
              onClick={() => setCity(c)}
              className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                city === c
                  ? "bg-[#231A14] text-[#FAF6F0]"
                  : "bg-[#F3ECE1] text-[#4E3F34] hover:bg-[#E8DCCB]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-white border border-[#E5D8C5]">
          <p className="font-serif text-2xl text-[#231A14]">No upcoming events found</p>
          <button
            onClick={() => {
              setCategory("All");
              setCity("All");
              setQuery("");
            }}
            className="mt-4 px-5 py-2.5 rounded-full bg-[#9B2C25] text-white text-sm font-medium cursor-pointer"
          >
            Show All Events
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filtered.map((event) => (
            <EventCard key={event.slug} event={event} registered={Boolean(rsvps[event.slug])} />
          ))}
        </div>
      )}
    </div>
  );
}
