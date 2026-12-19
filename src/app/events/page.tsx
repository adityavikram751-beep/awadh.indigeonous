import type { Metadata } from "next";
import { EventsExplorer } from "@/components/EventsExplorer";

export const metadata: Metadata = {
  title: "Events, Kathas & Utsavs in Awadh — Awadh",
  description:
    "Discover upcoming Saryu Maha Aartis, Ayodhya Deepotsav, Ram Kathas, Naimisharanya Parikramas, and community seva events across Awadh.",
};

export default function EventsPage() {
  return (
    <div className="bg-[#FAF6F0]">
      <section className="relative bg-[#231A14] text-[#FAF6F0] py-16 sm:py-20 overflow-hidden">
        <img
          src="/images/event-saryu-aarti.jpg"
          alt="Saryu River Maha Aarti"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1611]/92 via-[#1E1611]/75 to-[#1E1611]/45" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E7D5AD] mb-2">
            उत्सव एवं कथा • Community Gatherings
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-tight max-w-3xl">
            Upcoming Festivals, Aartis &amp; Kathas
          </h1>
          <p className="text-base text-[#EAE0D2] mt-3 max-w-2xl leading-relaxed">
            Stay connected with the spiritual calendar of Awadh. Reserve your complimentary
            family pass, download calendar reminders, and celebrate together in devotion.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <EventsExplorer />
      </section>
    </div>
  );
}
