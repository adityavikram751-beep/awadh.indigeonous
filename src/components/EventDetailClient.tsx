"use client";

import React, { useState } from "react";
import { CalendarPlus, CheckCircle2, Ticket, Users } from "lucide-react";
import { TempleEvent } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import { downloadEventICS } from "@/lib/format";

export function EventDetailClient({ event }: { event: TempleEvent }) {
  const { rsvps, registerForEvent, showToast } = useStore();
  const existing = rsvps[event.slug];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || phone.trim().length < 10) {
      showToast("Please enter your name and valid 10-digit mobile number.", "info");
      return;
    }
    registerForEvent(event.slug, name.trim(), phone.trim(), guests);
  };

  return (
    <div className="rounded-2xl bg-white border border-[#E5D8C5] overflow-hidden sticky top-28">
      <div className="bg-[#231A14] text-[#FAF6F0] px-6 py-4">
        <p className="text-[11px] uppercase tracking-[0.16em] text-[#E7D5AD] font-semibold">
          {event.entryType}
        </p>
        <h2 className="font-serif text-2xl font-semibold mt-0.5">
          {existing ? "Your Family Pass is Ready" : "Reserve Your Spot"}
        </h2>
      </div>

      <div className="p-6 space-y-5">
        {existing ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#F3ECE1] border border-[#DFD2BE] text-center space-y-1.5">
              <CheckCircle2 className="w-7 h-7 text-[#2F523A] mx-auto" />
              <p className="text-xs font-semibold uppercase tracking-wider text-[#766253]">
                Entry Pass Code
              </p>
              <p className="font-mono text-2xl font-bold text-[#9B2C25] tracking-wider">
                {existing.passCode}
              </p>
              <p className="text-xs text-[#4E3F34]">
                Registered for <strong>{existing.name}</strong> ({existing.guests}{" "}
                {existing.guests === 1 ? "person" : "people"})
              </p>
            </div>
            <p className="text-xs text-[#614F42] text-center leading-relaxed">
              Show this pass code at the Seva Welcome Desk 15 minutes before the programme begins.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Rajesh Kumar Mishra"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm text-[#231A14] focus:outline-none focus:border-[#9B2C25]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                Mobile Number (WhatsApp) *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="e.g. 9876543210"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm text-[#231A14] focus:outline-none focus:border-[#9B2C25]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#9B2C25]" />
                Number of Family Members
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm text-[#231A14] focus:outline-none focus:border-[#9B2C25]"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "Devotee" : "Devotees"}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#9B2C25] hover:bg-[#7A201B] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Ticket className="w-4 h-4" />
              Confirm Free Registration
            </button>

            <p className="text-[11px] text-center text-[#766253]">
              {event.spotsLeft} seating passes currently available
            </p>
          </form>
        )}

        <button
          type="button"
          onClick={() => {
            downloadEventICS(event);
            showToast("Calendar reminder (.ics) downloaded!");
          }}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full border border-[#DFD2BE] bg-[#FAF6F0] hover:bg-[#F3ECE1] text-[#231A14] text-xs font-semibold transition-colors cursor-pointer"
        >
          <CalendarPlus className="w-4 h-4 text-[#C56B1F]" />
          Add to Calendar (.ics)
        </button>
      </div>
    </div>
  );
}
