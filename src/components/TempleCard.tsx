import React from "react";
import Link from "next/link";
import { MapPin, Clock, Star, ArrowUpRight } from "lucide-react";
import { Temple } from "@/lib/types";

export function TempleCard({ temple }: { temple: Temple }) {
  return (
    <Link
      href={`/temples/${temple.slug}`}
      className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-[#E5D8C5] hover:border-[#C56B1F]/60 shadow-[0_2px_12px_-4px_rgba(35,26,20,0.06)] hover:shadow-[0_14px_34px_-12px_rgba(35,26,20,0.16)] transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3ECE1]">
        <img
          src={temple.image}
          alt={temple.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1611]/55 via-transparent to-transparent" />

        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#FAF6F0]/95 backdrop-blur-sm text-[#231A14] text-[11px] font-semibold tracking-wide shadow-sm">
            {temple.district}
          </span>
        </div>

        <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1E1611]/75 backdrop-blur-sm text-[#FAF6F0] text-[11px] font-semibold">
          <Star className="w-3 h-3 text-[#E7D5AD] fill-[#E7D5AD]" />
          <span>{temple.rating.toFixed(1)}</span>
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5">
          <p className="font-deva text-xs text-[#F3ECE1]/95 tracking-wide">
            {temple.hindiName}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-serif text-[23px] leading-snug font-semibold text-[#231A14] group-hover:text-[#9B2C25] transition-colors">
            {temple.name}
          </h3>
          <ArrowUpRight className="w-4 h-4 text-[#B48A3E] shrink-0 mt-1.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <p className="text-xs font-medium text-[#9B2C25] mt-1">{temple.deity}</p>

        <p className="text-sm text-[#614F42] mt-2.5 line-clamp-2 leading-relaxed">
          {temple.shortDescription}
        </p>

        <div className="mt-auto pt-4 border-t border-[#F0E6D8] flex flex-wrap items-center justify-between gap-2 text-xs text-[#766253]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#C56B1F]" />
            {temple.city}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#B48A3E]" />
            {temple.openHours.split(",")[0]}
          </span>
        </div>
      </div>
    </Link>
  );
}
