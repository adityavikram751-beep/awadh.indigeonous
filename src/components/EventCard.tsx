import React from "react";
import Link from "next/link";
import { Calendar, MapPin, Clock, ArrowRight, CheckCircle2 } from "lucide-react";
import { TempleEvent } from "@/lib/types";

export function EventCard({ event, registered }: { event: TempleEvent; registered?: boolean }) {
  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-[#E5D8C5] hover:border-[#9B2C25]/50 shadow-[0_2px_12px_-4px_rgba(35,26,20,0.06)] hover:shadow-[0_14px_34px_-12px_rgba(35,26,20,0.16)] transition-all duration-300"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-[#F3ECE1]">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1611]/60 via-transparent to-transparent" />

        <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#9B2C25] text-white text-[11px] font-semibold tracking-wide">
            {event.category}
          </span>
          {registered && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2F523A] text-white text-[11px] font-semibold">
              <CheckCircle2 className="w-3 h-3" /> Registered
            </span>
          )}
        </div>

        <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs text-[#FAF6F0]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Calendar className="w-3.5 h-3.5 text-[#E7D5AD]" />
            {event.displayDate}
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#1E1611]/70 backdrop-blur-sm text-[11px] text-[#E7D5AD]">
            {event.entryType}
          </span>
        </div>
      </div>

      <div className="flex-1 flex flex-col p-5">
        <p className="font-deva text-xs text-[#9B2C25] mb-1">
          {event.hindiTitle}
        </p>
        <h3 className="font-serif text-[22px] leading-snug font-semibold text-[#231A14] group-hover:text-[#9B2C25] transition-colors">
          {event.title}
        </h3>
        <p className="text-sm text-[#614F42] mt-2 line-clamp-2 leading-relaxed">
          {event.summary}
        </p>

        <div className="mt-4 space-y-1.5 text-xs text-[#766253]">
          <p className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#C56B1F] shrink-0" />
            <span className="line-clamp-1">{event.venue}</span>
          </p>
          <p className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#B48A3E] shrink-0" />
            <span>{event.timeRange}</span>
          </p>
        </div>

        <div className="mt-auto pt-4 border-t border-[#F0E6D8] flex items-center justify-between text-xs font-semibold">
          <span className="text-[#766253]">{event.spotsLeft} seats open</span>
          <span className="inline-flex items-center gap-1 text-[#9B2C25] group-hover:translate-x-0.5 transition-transform">
            View Details <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
