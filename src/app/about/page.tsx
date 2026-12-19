import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, HeartHandshake, BookOpen, Flame, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Awadh",
  description:
    "Learn about Awadh (awadh.hindigenous.com), based in Vinoba Puri, Sultanpur, Uttar Pradesh — preserving sacred heritage across Ayodhya, Sultanpur, Lucknow, Naimisharanya & Barabanki.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF6F0]">
      {/* Hero */}
      <section className="relative bg-[#231A14] text-[#FAF6F0] py-20 sm:py-24 overflow-hidden">
        <img
          src="/images/temple-ram-mandir.jpg"
          alt="Carved sandstone temple in Ayodhya"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1611]/95 via-[#1E1611]/75 to-[#1E1611]/45" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E7D5AD] mb-3">
              हमारे बारे में • About Awadh (Hindigenous)
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold leading-[1.06]">
              Preserving the Sacred Warmth of Awadh for Today’s Families
            </h1>
            <p className="text-base sm:text-lg text-[#EAE0D2] mt-5 leading-relaxed max-w-2xl">
              Rooted in Vinoba Puri, Sultanpur, Uttar Pradesh, Awadh (awadh.hindigenous.com)
              brings together verified temple heritage, living community utsavs,
              and honest pooja samagri under one serene roof.
            </p>
          </div>
        </div>
      </section>

      {/* Story Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#E5D8C5]">
                <img
                  src="/images/temple-hanuman-garhi.jpg"
                  alt="Hanuman Garhi Ayodhya"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#E5D8C5] mt-8">
                <img
                  src="/images/event-katha.jpg"
                  alt="Awadh Ram Katha pavilion"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25]">
              हमारा उद्देश्य • Why We Exist
            </p>
            <h2 className="font-serif text-4xl font-semibold text-[#231A14] leading-tight">
              A Single Dignified Home for Awadh’s Devotional Life
            </h2>
            <p className="text-[15.5px] text-[#4E3F34] leading-relaxed">
              For centuries, the people of Awadh have lived with quiet devotion — early morning
              visits to Hanuman Garhi and Mankameshwar, monthly journeys to Naimisharanya,
              and evening Ramcharitmanas recitations echoed with brass bells and pure sandalwood dhoop.
            </p>
            <p className="text-[15.5px] text-[#4E3F34] leading-relaxed">
              Yet online, accurate temple timings were scattered, local katha announcements were
              hard to find, and market pooja items often contained synthetic fragrances or coated metals.
              Awadh (awadh.hindigenous.com) was created to restore authenticity, grace, and trust across all three — connecting families from Sultanpur, Ayodhya, Lucknow, Naimisharanya, and Barabanki.
            </p>

            <div className="grid grid-cols-3 gap-5 pt-4 border-t border-[#E5D8C5]">
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-[#9B2C25]">9+</p>
                <p className="text-xs text-[#766253] mt-1">Documented Shrines</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-[#9B2C25]">120+</p>
                <p className="text-xs text-[#766253] mt-1">Craft Families</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-bold text-[#9B2C25]">15K+</p>
                <p className="text-xs text-[#766253] mt-1">Awadh Homes Served</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="bg-[#F3ECE1] border-y border-[#E5D8C5] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
              हमारे मूल्य • Our Guiding Pillars
            </p>
            <h2 className="font-serif text-4xl font-semibold text-[#231A14]">
              Built on Purity, Respect &amp; Community Seva
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Verified Purity",
                desc: "Charcoal-free dhoop made from temple flowers, natural Himalayan rudraksha, and solid lead-free brass & copper.",
              },
              {
                icon: HeartHandshake,
                title: "Artisan Livelihoods",
                desc: "Fair direct partnerships with kumhar potter households in Ayodhya, brass artisans in UP, and herb guilds in Sitapur.",
              },
              {
                icon: BookOpen,
                title: "Authentic Knowledge",
                desc: "Carefully verified temple histories, realistic darshan timings, and respectful travel tips curated with local elders.",
              },
              {
                icon: Flame,
                title: "Living Community",
                desc: "Free pass registration for Saryu aartis, Ram Kathas, Navratri gatherings, and eco-conscious river deepdaan.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-white border border-[#E5D8C5]"
                >
                  <div className="w-11 h-11 rounded-full bg-[#F6E7D4] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-[#9B2C25]" />
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-[#231A14] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#614F42] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regions of Awadh */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
            अवध क्षेत्र • Regions We Serve
          </p>
          <h2 className="font-serif text-4xl font-semibold text-[#231A14]">
            Rooted Across the Heart of Awadh
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              city: "Sultanpur",
              hindi: "सुल्तानपुर",
              note: "Sitakund Dham, Dhopap, Gomti ghats & our Vinoba Puri home desk",
            },
            {
              city: "Ayodhya Dham",
              hindi: "अयोध्या",
              note: "Shri Ram Janmabhoomi, Hanuman Garhi, Kanak Bhawan & Saryu ghats",
            },
            {
              city: "Lucknow",
              hindi: "लखनऊ",
              note: "Chandrika Devi, Mankameshwar Mandir & community kathas",
            },
            {
              city: "Naimisharanya",
              hindi: "नैमिषारण्य",
              note: "Chakra Tirtha, Lalita Devi Shakti Peeth & Vyas Gaddi",
            },
          ].map((r) => (
            <div key={r.city} className="p-6 rounded-2xl bg-white border border-[#E5D8C5]">
              <div className="flex items-center justify-between mb-2">
                <MapPin className="w-4 h-4 text-[#C56B1F]" />
                <span className="font-deva text-xs text-[#9B2C25] font-medium">
                  {r.hindi}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#231A14]">{r.city}</h3>
              <p className="text-xs text-[#614F42] mt-2 leading-relaxed">{r.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-[#231A14] text-[#FAF6F0] p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold">
              Explore Sacred Awadh With Us
            </h2>
            <p className="text-sm text-[#D9CBB7] mt-2 max-w-xl">
              Whether you are planning a family darshan in Ayodhya or setting up your home mandir,
              we are here to serve.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/temples"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C56B1F] hover:bg-[#AE5B16] text-white text-sm font-semibold transition-colors"
            >
              Explore Temples
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#E7D5AD]/50 text-[#FAF6F0] hover:bg-[#FAF6F0]/10 text-sm font-semibold transition-colors"
            >
              Shop Samagri
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
