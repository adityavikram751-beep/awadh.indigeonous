"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, PlayCircle } from "lucide-react";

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
    secondaryCta: { label: "Live Darshan & Videos", href: "/live", isLive: true },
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
    primaryCta: { label: "Watch Live Darshan", href: "/live" },
    secondaryCta: { label: "Upcoming Events", href: "/events" },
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

const AUTO_INTERVAL_MS = 6000;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, AUTO_INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, next]);

  const current = slides[activeIndex];

  return (
    <section
      className="relative min-h-[78vh] sm:min-h-[85vh] flex items-center overflow-hidden bg-[#1E1611]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured highlights carousel"
    >
      {/* Background slides with smooth crossfade & gentle zoom */}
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
              className={`w-full h-full object-cover object-center transition-transform duration-[6500ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      {/* Editorial warm gradient scrims */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#1E1611]/92 via-[#1E1611]/64 to-[#1E1611]/25" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#1E1611]/82 via-transparent to-[#1E1611]/30" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 w-full">
        <div className="max-w-2xl" key={current.id}>
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FAF6F0]/12 backdrop-blur-md border border-[#E7D5AD]/35 text-[#E7D5AD] text-xs font-medium tracking-wider uppercase mb-6 animate-fade-up">
            <span className="font-deva text-sm normal-case tracking-normal text-[#F6E7D4]">
              {current.devaPill}
            </span>
            <span className="w-1 h-1 rounded-full bg-[#E7D5AD]" />
            <span>{current.locationPill}</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-6xl lg:text-[72px] font-semibold text-[#FAF6F0] leading-[1.03] tracking-tight animate-fade-up">
            {current.titleBefore}
            <span className="text-[#E7D5AD] italic font-normal">{current.titleAccent}</span>
            {current.titleAfter}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#EAE0D2] leading-relaxed max-w-xl animate-fade-up">
            {current.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4 animate-fade-up">
            <Link
              href={current.primaryCta.href}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C56B1F] hover:bg-[#AE5B16] text-white text-sm font-semibold tracking-wide transition-colors shadow-lg"
            >
              {current.primaryCta.label}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href={current.secondaryCta.href}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FAF6F0]/12 hover:bg-[#FAF6F0]/22 backdrop-blur-md border border-[#FAF6F0]/40 text-[#FAF6F0] text-sm font-semibold tracking-wide transition-colors"
            >
              {current.secondaryCta.isLive && (
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
                </span>
              )}
              {current.secondaryCta.isLive ? <PlayCircle className="w-4 h-4 text-[#E7D5AD]" /> : null}
              {current.secondaryCta.label}
            </Link>
          </div>

          {/* Subtle Stats Row */}
          <div className="mt-12 pt-8 border-t border-[#FAF6F0]/20 grid grid-cols-3 gap-6 max-w-lg">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#E7D5AD]">9+</p>
              <p className="text-xs text-[#DFD2BE] mt-0.5 tracking-wide">Sacred Temples</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#E7D5AD]">24×7</p>
              <p className="text-xs text-[#DFD2BE] mt-0.5 tracking-wide">Live Darshan Link</p>
            </div>
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#E7D5AD]">100%</p>
              <p className="text-xs text-[#DFD2BE] mt-0.5 tracking-wide">Pure Samagri</p>
            </div>
          </div>
        </div>
      </div>

      {/* Left / Right Slide Arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#1E1611]/55 hover:bg-[#1E1611]/85 backdrop-blur-sm border border-[#E7D5AD]/35 text-[#FAF6F0] items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#1E1611]/55 hover:bg-[#1E1611]/85 backdrop-blur-sm border border-[#E7D5AD]/35 text-[#FAF6F0] items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Bottom Dots + Slide Counter */}
      <div className="absolute bottom-6 left-0 right-0 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}: ${s.locationPill}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? "w-9 bg-[#E7D5AD]"
                  : "w-2 bg-[#FAF6F0]/45 hover:bg-[#FAF6F0]/75"
              }`}
            />
          ))}
        </div>

        <span className="text-xs font-medium tracking-widest text-[#E7D5AD]/90">
          0{activeIndex + 1} / 0{slides.length}
        </span>
      </div>
    </section>
  );
}
