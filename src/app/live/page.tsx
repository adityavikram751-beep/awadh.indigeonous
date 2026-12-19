import type { Metadata } from "next";
import { LiveDarshanClient } from "@/components/LiveDarshanClient";

export const metadata: Metadata = {
  title: "Live Darshan & Sacred Videos — Awadh",
  description:
    "Watch official Shri Ram Lalla live darshan from Ayodhya, Saryu Ghat evening aarti, Hanuman Chalisa, Ram Stuti, and Maha Mrityunjaya Mantra videos.",
};

export default function LiveDarshanPage() {
  return (
    <div className="bg-[#FAF6F0]">
      <section className="relative bg-[#1E1611] text-[#FAF6F0] py-14 sm:py-18 overflow-hidden">
        <img
          src="/images/event-saryu-aarti.jpg"
          alt="Evening Saryu Aarti"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1611]/95 via-[#1E1611]/75 to-[#1E1611]/45" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600/90 text-white text-xs font-semibold tracking-wider uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            Live Darshan &amp; Bhajan Theater
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-tight max-w-3xl">
            Live Darshan, Aarti &amp; Sacred Videos
          </h1>
          <p className="text-base text-[#EAE0D2] mt-3 max-w-2xl leading-relaxed">
            Connect directly with Ayodhya’s daily broadcasts, play timeless Hanuman Chalisa &amp;
            Shri Ram Aarti right here, or launch official live temple streams.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <LiveDarshanClient />
      </section>
    </div>
  );
}
