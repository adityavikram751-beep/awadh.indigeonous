import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Flame,
  Sun,
  CalendarDays,
  ShieldCheck,
  Sparkles,
  Truck,
  HeartHandshake,
  Quote,
} from "lucide-react";
import { HomeTemplesSection } from "@/components/HomeTemplesSection";
import { EventCard } from "@/components/EventCard";
import { ProductCard } from "@/components/ProductCard";
import { BlogCard } from "@/components/BlogCard";
import { NewsletterBanner } from "@/components/NewsletterBanner";
import { events } from "@/data/events";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blogs";

export default function HomePage() {
  const featuredEvents = events.slice(0, 3);
  const featuredProducts = products.slice(0, 4);
  const featuredBlogs = blogPosts.slice(0, 3);

  return (
    <div className="bg-[#FAF6F0]">
      {/* GRAND HERO SECTION */}
      <section className="relative min-h-[78vh] sm:min-h-[84vh] flex items-center overflow-hidden bg-[#1E1611]">
        <img
          src="/images/hero-ayodhya.jpg"
          alt="Golden sunrise over a carved Nagara temple and Saryu river ghats lined with glowing diyas in Awadh"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />
        {/* Warm editorial gradient scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1611]/90 via-[#1E1611]/62 to-[#1E1611]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1611]/75 via-transparent to-[#1E1611]/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#FAF6F0]/12 backdrop-blur-md border border-[#E7D5AD]/35 text-[#E7D5AD] text-xs font-medium tracking-wider uppercase mb-6">
              <span className="font-deva text-sm normal-case tracking-normal text-[#F6E7D4]">
                ॥ अवध ॥
              </span>
              <span className="w-1 h-1 rounded-full bg-[#E7D5AD]" />
              <span>Sultanpur • Ayodhya • Lucknow</span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[72px] font-semibold text-[#FAF6F0] leading-[1.03] tracking-tight">
              Sacred Heritage of{" "}
              <span className="text-[#E7D5AD] italic font-normal">Awadh</span>,{" "}
              Brought Home.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#EAE0D2] leading-relaxed max-w-xl">
              Discover the timeless temples of Shri Ram’s land, join community aartis and
              utsavs across Awadh, and bring home pure, artisan-crafted pooja samagri.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#temples"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C56B1F] hover:bg-[#AE5B16] text-white text-sm font-semibold tracking-wide transition-colors shadow-lg"
              >
                Explore Famous Temples
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#FAF6F0]/12 hover:bg-[#FAF6F0]/22 backdrop-blur-md border border-[#FAF6F0]/40 text-[#FAF6F0] text-sm font-semibold tracking-wide transition-colors"
              >
                Shop Pooja Samagri
              </Link>
            </div>

            {/* Subtle Stats Row */}
            <div className="mt-12 pt-8 border-t border-[#FAF6F0]/20 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#E7D5AD]">9+</p>
                <p className="text-xs text-[#DFD2BE] mt-0.5 tracking-wide">Sacred Temples</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#E7D5AD]">120+</p>
                <p className="text-xs text-[#DFD2BE] mt-0.5 tracking-wide">Awadh Artisans</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#E7D5AD]">100%</p>
                <p className="text-xs text-[#DFD2BE] mt-0.5 tracking-wide">Pure Samagri</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DAILY AWADH SPIRITUAL GUIDE STRIP */}
      <section className="bg-[#F3ECE1] border-b border-[#E5D8C5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#DFD2BE]">
            <div className="flex items-center gap-3.5 pt-1 sm:pt-0">
              <div className="w-10 h-10 rounded-full bg-[#FAF6F0] border border-[#E5D8C5] flex items-center justify-center shrink-0">
                <Sun className="w-4 h-4 text-[#C56B1F]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#766253] font-semibold">
                  Panchang Guide
                </p>
                <p className="text-sm font-semibold text-[#231A14]">
                  Margashirsha Shukla Dashami
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-4 sm:pt-0 sm:pl-6">
              <div className="w-10 h-10 rounded-full bg-[#FAF6F0] border border-[#E5D8C5] flex items-center justify-center shrink-0">
                <Flame className="w-4 h-4 text-[#9B2C25]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#766253] font-semibold">
                  Saryu Sandhya Aarti
                </p>
                <p className="text-sm font-semibold text-[#231A14]">
                  Daily 6:20 PM • Ram Ki Paidi
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-4 sm:pt-0 sm:pl-6">
              <div className="w-10 h-10 rounded-full bg-[#FAF6F0] border border-[#E5D8C5] flex items-center justify-center shrink-0">
                <CalendarDays className="w-4 h-4 text-[#B48A3E]" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#766253] font-semibold">
                  Next Maha Utsav
                </p>
                <p className="text-sm font-semibold text-[#231A14]">
                  Makar Sankranti Deepotsav • 14 Jan
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAMOUS TEMPLES OF AWADH (CARD FORMAT WITH DISTRICT FILTER) */}
      <HomeTemplesSection />

      {/* AWADH HERITAGE EDITORIAL SPLIT */}
      <section className="bg-[#231A14] text-[#FAF6F0] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 heritage-pattern pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#E7D5AD]">
                हमारी विरासत • Our Living Culture
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.08] text-[#FAF6F0]">
                From Ayodhya’s Ghats to Every Awadhi Home Altar
              </h2>
              <p className="text-[#D9CBB7] text-base leading-relaxed">
                Awadh is more than geography — it is a warm rhythm of morning bells,
                Ramcharitmanas chaupais, riverside deepdaan, and gracious hospitality.
                We created Awadh (awadh.hindigenous.com) so families across Sultanpur, Lucknow,
                Ayodhya, Sitapur, and Barabanki can stay connected to their temples, upcoming kathas, and
                trustworthy pooja essentials in one serene place.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#2E231B] border border-[#3E3026]">
                  <ShieldCheck className="w-5 h-5 text-[#E7D5AD] mb-2" />
                  <h3 className="font-serif text-xl font-semibold">Temple-Trusted Purity</h3>
                  <p className="text-xs text-[#C9B8A3] mt-1 leading-relaxed">
                    Charcoal-free dhoop, solid brassware, and authentic lab-checked rudraksha.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#2E231B] border border-[#3E3026]">
                  <HeartHandshake className="w-5 h-5 text-[#E7D5AD] mb-2" />
                  <h3 className="font-serif text-xl font-semibold">Direct Artisan Support</h3>
                  <p className="text-xs text-[#C9B8A3] mt-1 leading-relaxed">
                    Every diya and brass piece directly sustains potter &amp; craft families of UP.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#E7D5AD] hover:text-white transition-colors"
                >
                  Read our Awadh story
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#E7D5AD]/25">
                  <img
                    src="/images/temple-kanak-bhawan.jpg"
                    alt="Kanak Bhawan Palace Courtyard Ayodhya"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#E7D5AD]/25">
                  <img
                    src="/images/event-saryu-aarti.jpg"
                    alt="Evening Saryu Maha Aarti ceremony"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS IN AWADH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
              आगामी उत्सव • Community Calendar
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#231A14] leading-[1.08]">
              Upcoming Events &amp; Kathas
            </h2>
            <p className="text-sm sm:text-base text-[#614F42] mt-3 leading-relaxed">
              Reserve your free family pass for Saryu Maha Aarti, Ram Katha gatherings,
              and seasonal parikramas happening across Awadh.
            </p>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#9B2C25] hover:text-[#7A201B] transition-colors shrink-0"
          >
            View full calendar
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {featuredEvents.map((event) => (
            <EventCard key={event.slug} event={event} />
          ))}
        </div>
      </section>

      {/* SACRED POOJA SAMAGRI SHOP PREVIEW */}
      <section className="bg-[#F3ECE1] border-y border-[#E5D8C5] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
                पूजा सामग्री • Authentic E-Commerce Store
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#231A14] leading-[1.08]">
                Sacred Essentials for Daily Pooja
              </h2>
              <p className="text-sm sm:text-base text-[#614F42] mt-3 leading-relaxed">
                Click any product for detailed contents, purity notes, and variants — add
                to bag or buy instantly with Cash on Delivery &amp; UPI.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#231A14] hover:bg-[#3A2C23] text-[#FAF6F0] text-sm font-medium transition-colors shrink-0"
            >
              Visit Full Shop
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Service assurance strip */}
          <div className="mt-12 pt-8 border-t border-[#DFD2BE] grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-[#4E3F34]">
            <div className="flex items-center gap-3">
              <Truck className="w-5 h-5 text-[#9B2C25] shrink-0" />
              <span><strong>Fast Sultanpur &amp; Awadh Dispatch</strong> — Free above ₹499</span>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#C56B1F] shrink-0" />
              <span><strong>100% Pure &amp; Natural</strong> — Zero charcoal or synthetic fillers</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#2F523A] shrink-0" />
              <span><strong>Safe Payment Choices</strong> — UPI, Cards &amp; Cash on Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* JOURNAL / BLOG PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
              ज्ञान पत्रिका • Stories &amp; Guides
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#231A14] leading-[1.08]">
              From the Awadh Journal
            </h2>
            <p className="text-sm sm:text-base text-[#614F42] mt-3 leading-relaxed">
              Practical pilgrimage guides, sacred history, and home mandir wisdom — click any
              card to read the full article.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#9B2C25] hover:text-[#7A201B] transition-colors shrink-0"
          >
            Read all articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {featuredBlogs.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* DEVOTEE VOICES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
            श्रद्धालुओं के अनुभव • Community Voices
          </p>
          <h2 className="font-serif text-4xl font-semibold text-[#231A14]">
            Trusted by Families Across Awadh
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote:
                "Bahut hi shant aur classy website hai. Maa ne Shri Ram Janmabhoomi ka poora aarti timing padha aur humne sandhya dhoop combo bhi mangwaya.",
              name: "Anshuman Tiwari",
              city: "Gomti Nagar, Lucknow",
            },
            {
              quote:
                "Pehli baar ek aisa portal dekha jo Ayodhya, Naimisharanya aur Barabanki sab mandiron ki genuine jankari aur shuddh pooja saman ek jagah deta hai.",
              name: "Kavita Srivastava",
              city: "Civil Lines, Ayodhya",
            },
            {
              quote:
                "Saryu Maha Aarti ka free family pass ek minute me mil gaya aur hammered copper kalash ki quality bilkul heavy heirloom jaisi aayi.",
              name: "Rajeshwar Mishra",
              city: "Barabanki, UP",
            },
          ].map((item) => (
            <div
              key={item.name}
              className="p-6 rounded-2xl bg-white border border-[#E5D8C5] flex flex-col justify-between"
            >
              <div>
                <Quote className="w-6 h-6 text-[#B48A3E] opacity-70 mb-3" />
                <p className="text-sm text-[#4E3F34] leading-relaxed">{item.quote}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#F0E6D8]">
                <p className="font-serif text-lg font-semibold text-[#231A14]">{item.name}</p>
                <p className="text-xs text-[#766253]">{item.city}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <NewsletterBanner />
    </div>
  );
}
