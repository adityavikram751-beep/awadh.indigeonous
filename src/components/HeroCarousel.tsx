"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, PlayCircle } from "lucide-react";

interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  devaPill: string;
  locationPill: string;
  titleBefore: string;
  titleAccent: string;
  titleAfter: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string; isLive?: boolean };
}

const slides: HeroSlide[] = [
  {
    id: "ayodhya-heritage",
    image: "/images/hero-ayodhya.jpg",
    alt: "Golden sunrise over a carved Nagara temple and Saryu river ghats lined with glowing diyas",
    devaPill: "॥ अवध ॥",
    locationPill: "Sultanpur • Ayodhya • Lucknow",
    titleBefore: "Sacred Heritage of ",
    titleAccent: "Awadh",
    titleAfter: ", Brought Home.",
    description:
      "Discover the timeless temples of Shri Ram’s land, watch live darshan & bhajans, and bring home pure artisan-crafted pooja samagri.",
    primaryCta: { label: "Explore Famous Temples", href: "#temples" },
    secondaryCta: { label: "Live Darshan", href: "https://www.youtube.com/@DoordarshanNational/streams", isLive: true },
  },
  {
    id: "saryu-aarti",
    image: "/images/event-saryu-aarti.jpg",
    alt: "Priests performing evening Saryu Maha Aarti with multi-tiered brass camphor lamps",
    devaPill: "॥ लाइव दर्शन ॥",
    locationPill: "Daily Sandhya Aarti • Ayodhya",
    titleBefore: "Experience Divine ",
    titleAccent: "Live Aarti",
    titleAfter: " & Devotional Videos.",
    description:
      "Tune in daily for Shri Ram Lalla official darshan, Saryu Ghat evening aarti, Hanuman Chalisa, Ram Stuti, and Maha Mrityunjaya chants.",
    primaryCta: { label: "Watch Bhajan Videos", href: "#videos" },
    secondaryCta: { label: "Live Darshan", href: "https://www.youtube.com/@DoordarshanNational/streams", isLive: true },
  },
  {
    id: "sultanpur-sitakund",
    image: "/images/temple-naimisharanya.jpg",
    alt: "Ancient circular sacred water tank surrounded by sandstone steps and glowing dusk diyas",
    devaPill: "॥ पावन तीर्थ ॥",
    locationPill: "Sitakund Dham • Naimisharanya",
    titleBefore: "From ",
    titleAccent: "Sultanpur",
    titleAfter: " to Naimisharanya’s Sanctuaries.",
    description:
      "Read verified temple histories, exact aarti schedules, Ramayana stories, and travel guides crafted lovingly for families across Awadh.",
    primaryCta: { label: "Read Temple Guides", href: "/temples" },
    secondaryCta: { label: "Read Our Blog", href: "/blog" },
  },
  {
    id: "pooja-samagri",
    image: "/images/event-katha.jpg",
    alt: "Traditional Ram Katha pavilion decorated with marigold flowers and brass lamps",
    devaPill: "॥ पूजा सामग्री ॥",
    locationPill: "Pure & Handcrafted • AWADH10",
    titleBefore: "Pure Essentials for Your ",
    titleAccent: "Home Mandir",
    titleAfter: ".",
    description:
      "Order charcoal-free flower dhoop, hammered copper kalash, certified Rudraksha malas, and silk-bound Ramcharitmanas delivered from Sultanpur.",
    primaryCta: { label: "Shop Pooja Samagri", href: "/shop" },
    secondaryCta: { label: "Contact Seva Desk", href: "/contact" },
  },
];

const AUTO_INTERVAL_MS = 4500;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  const current = slides[activeIndex];

  return (
    <section
      className="relative min-h-[72vh] sm:min-h-[80vh] lg:min-h-[84vh] flex items-center overflow-hidden bg-[#1E1611]"
      aria-label="Featured highlights auto-sliding banner"
    >
      {/* Background slides — pure smooth auto crossfade & zoom */}
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.alt}
              className={`w-full h-full object-cover object-center transition-transform duration-[5000ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      {/* Editorial warm gradient scrims */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#1E1611]/92 via-[#1E1611]/66 to-[#1E1611]/25" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#1E1611]/82 via-transparent to-[#1E1611]/30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 w-full">
        <div className="max-w-2xl" key={current.id}>
          <div className="inline-flex flex-wrap items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#FAF6F0]/12 backdrop-blur-md border border-[#E7D5AD]/35 text-[#E7D5AD] text-[10px] sm:text-xs font-medium tracking-wider uppercase mb-5 sm:mb-6 animate-fade-up">
            <span className="font-deva text-xs sm:text-sm normal-case tracking-normal text-[#F6E7D4]">
              {current.devaPill}
            </span>
            <span className="w-1 h-1 rounded-full bg-[#E7D5AD]" />
            <span>{current.locationPill}</span>
          </div>

          <h1 className="font-serif text-[38px] sm:text-5xl md:text-6xl lg:text-[72px] font-semibold text-[#FAF6F0] leading-[1.05] tracking-tight animate-fade-up">
            {current.titleBefore}
            <span className="text-[#E7D5AD] italic font-normal">{current.titleAccent}</span>
            {current.titleAfter}
          </h1>

          <p className="mt-4 sm:mt-6 text-sm sm:text-base md:text-lg text-[#EAE0D2] leading-relaxed max-w-xl animate-fade-up">
            {current.description}
          </p>

          <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 animate-fade-up">
            <Link
              href={current.primaryCta.href}
              className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#C56B1F] hover:bg-[#AE5B16] text-white text-sm font-semibold tracking-wide transition-colors shadow-lg"
            >
              {current.primaryCta.label}
              <ArrowRight className="w-4 h-4" />
            </Link>
            {current.secondaryCta.isLive ? (
              <a
                href={current.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-red-600/90 hover:bg-red-700 backdrop-blur-md border border-red-400/50 text-white text-sm font-semibold tracking-wide transition-colors shadow-lg"
              >
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
                </span>
                <PlayCircle className="w-4 h-4 shrink-0" />
                {current.secondaryCta.label}
              </a>
            ) : (
              <Link
                href={current.secondaryCta.href}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#FAF6F0]/12 hover:bg-[#FAF6F0]/22 backdrop-blur-md border border-[#FAF6F0]/40 text-[#FAF6F0] text-sm font-semibold tracking-wide transition-colors"
              >
                {current.secondaryCta.label}
              </Link>
            )}
          </div>

          {/* Responsive Stats Row */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-[#FAF6F0]/20 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg">
            <div>
              <p className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-[#E7D5AD]">9+</p>
              <p className="text-[11px] sm:text-xs text-[#DFD2BE] mt-0.5 tracking-wide">Sacred Temples</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-[#E7D5AD]">24×7</p>
              <p className="text-[11px] sm:text-xs text-[#DFD2BE] mt-0.5 tracking-wide">Live Darshan</p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold text-[#E7D5AD]">100%</p>
              <p className="text-[11px] sm:text-xs text-[#DFD2BE] mt-0.5 tracking-wide">Pure Samagri</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
