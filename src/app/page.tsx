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
  Play,
  Radio,
  ExternalLink,
} from "lucide-react";
import { HeroCarousel } from "@/components/HeroCarousel";
import { HomeTemplesSection } from "@/components/HomeTemplesSection";
import { EventCard } from "@/components/EventCard";
import { ProductCard } from "@/components/ProductCard";
import { BlogCard } from "@/components/BlogCard";
import { NewsletterBanner } from "@/components/NewsletterBanner";
import { events } from "@/data/events";
import { products } from "@/data/products";
import { blogPosts } from "@/data/blogs";
import { sacredVideos } from "@/data/videos";

export default function HomePage() {
  const featuredEvents = events.slice(0, 3);
  const featuredProducts = products.slice(0, 4);
  const featuredBlogs = blogPosts.slice(0, 3);
  const previewVideos = sacredVideos.slice(0, 3);

  return (
    <div className="bg-[#FAF6F0]">
      {/* SLIDING HERO BANNER CAROUSEL */}
      <HeroCarousel />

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

      {/* LIVE DARSHAN & DEVOTIONAL VIDEOS SECTION */}
      <section className="bg-[#1E1611] text-[#FAF6F0] border-y border-[#3A2C23] py-20 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 heritage-pattern pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/90 text-white text-[11px] font-bold tracking-wider uppercase mb-3">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                Live Darshan &amp; Sacred Videos
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.08]">
                Daily Darshan, Aarti &amp; Bhajans
              </h2>
              <p className="text-sm sm:text-base text-[#D9CBB7] mt-3 leading-relaxed">
                Watch official Shri Ram Lalla Ayodhya broadcasts live, Saryu Ghat evening aarti,
                Hanuman Chalisa, Ram Stuti, and Maha Mrityunjaya chants from home.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="https://www.youtube.com/@DoordarshanNational/streams"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-semibold transition-colors"
              >
                Live Ayodhya Stream
                <ExternalLink className="w-4 h-4" />
              </a>
              <Link
                href="/live"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#E7D5AD]/50 text-[#FAF6F0] hover:bg-[#FAF6F0]/10 text-sm font-semibold transition-colors"
              >
                Open Video Theater
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewVideos.map((vid) => (
              <Link
                key={vid.id}
                href="/live"
                className="group rounded-2xl overflow-hidden bg-[#2A2019] border border-[#3E3026] hover:border-[#E7D5AD]/60 transition-all duration-300"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1E1611]/35 group-hover:bg-[#1E1611]/50 flex items-center justify-center transition-colors">
                    <div className="w-12 h-12 rounded-full bg-[#C56B1F] text-white flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-[#1E1611]/85 text-[#FAF6F0] text-[11px]">
                    {vid.duration}
                  </span>
                </div>
                <div className="p-5">
                  <p className="font-deva text-xs text-[#E7D5AD] mb-1">{vid.hindiTitle}</p>
                  <h3 className="font-serif text-xl font-semibold text-[#FAF6F0] group-hover:text-[#E7D5AD] transition-colors">
                    {vid.title}
                  </h3>
                  <p className="text-xs text-[#C9B8A3] mt-1">{vid.artist}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SACRED DAILY CHAUPAI & FESTIVAL CALENDAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Sacred Verse */}
          <div className="lg:col-span-5 rounded-3xl bg-[#F3ECE1] border border-[#E5D8C5] p-8 sm:p-10 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-3">
              आज का पावन विचार • Daily Verse
            </p>
            <p className="font-deva text-2xl sm:text-3xl text-[#231A14] leading-relaxed font-medium">
              “परहित सरिस धर्म नहिं भाई।<br />पर पीड़ा सम नहिं अधमाई॥”
            </p>
            <p className="font-serif text-lg italic text-[#614F42] mt-4 leading-relaxed">
              There is no dharma greater than serving the wellbeing of others, and no harm
              deeper than causing pain to another soul.
            </p>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9B2C25] mt-5 pt-4 border-t border-[#DFD2BE]">
              — Goswami Tulsidas • Shri Ramcharitmanas
            </p>
          </div>

          {/* Annual Awadh Festival Calendar */}
          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E5D8C5] p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
              वार्षिक पर्व पंचांग • Sacred Calendar
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14] mb-6">
              Key Festivals Celebrated Across Awadh
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {[
                { name: "Makar Sankranti Snan", place: "Sitakund & Saryu", month: "January" },
                { name: "Mahashivratri Kanwar", place: "Lodheshwar Mahadev", month: "Feb / March" },
                { name: "Shri Ram Navami", place: "Ayodhya Dham", month: "March / April" },
                { name: "Hanuman Jayanti & Bada Mangal", place: "Hanuman Garhi & Lucknow", month: "April – June" },
                { name: "Shardiya Navratri", place: "Chandrika Devi & Devkali", month: "Oct / Nov" },
                { name: "Deepotsav & Kartik Purnima", place: "Ayodhya & Sultanpur", month: "Nov" },
              ].map((fest) => (
                <div
                  key={fest.name}
                  className="p-4 rounded-xl bg-[#FAF6F0] border border-[#E5D8C5] flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#231A14]">{fest.name}</p>
                    <p className="text-xs text-[#766253] mt-0.5">{fest.place}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#F6E7D4] text-[#9B2C25] text-[11px] font-semibold whitespace-nowrap">
                    {fest.month}
                  </span>
                </div>
              ))}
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
