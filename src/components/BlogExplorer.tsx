"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowRight } from "lucide-react";
import { blogPosts, blogCategories } from "@/data/blogs";
import { BlogCard } from "./BlogCard";

export function BlogExplorer() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const featuredPost = blogPosts[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.hindiTitle.includes(query.trim()) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, query]);

  const showFeaturedBanner = category === "All" && !query.trim();
  const gridPosts = showFeaturedBanner ? filtered.slice(1) : filtered;

  return (
    <div className="space-y-12">
      {/* Controls */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E5D8C5] space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {blogCategories.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors border cursor-pointer ${
                    active
                      ? "bg-[#9B2C25] text-white border-[#9B2C25]"
                      : "bg-[#FAF6F0] text-[#4E3F34] border-[#E5D8C5] hover:border-[#9B2C25]/50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#766253] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, guides..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#FAF6F0] border border-[#DFD2BE] text-sm text-[#231A14] placeholder:text-[#766253] focus:outline-none focus:border-[#9B2C25]"
            />
          </div>
        </div>
      </div>

      {/* Featured Lead Story Card */}
      {showFeaturedBanner && featuredPost && (
        <Link
          href={`/blog/${featuredPost.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-[#E5D8C5] hover:border-[#C56B1F]/60 shadow-[0_4px_20px_-8px_rgba(35,26,20,0.08)] hover:shadow-[0_18px_40px_-14px_rgba(35,26,20,0.16)] transition-all duration-300"
        >
          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[360px] overflow-hidden bg-[#F3ECE1]">
            <img
              src={featuredPost.image}
              alt={featuredPost.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-3.5 py-1 rounded-full bg-[#231A14]/90 text-[#E7D5AD] text-[11px] font-semibold uppercase tracking-wider">
                Featured Story
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#FAF6F0]/95 text-[#9B2C25] text-[11px] font-semibold">
                {featuredPost.category}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-center">
            <p className="font-deva text-sm text-[#9B2C25] mb-2">
              {featuredPost.hindiTitle}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#231A14] leading-tight group-hover:text-[#9B2C25] transition-colors">
              {featuredPost.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#614F42] mt-4 leading-relaxed">
              {featuredPost.excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#766253]">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#C56B1F]" />
                {featuredPost.publishedDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#B48A3E]" />
                {featuredPost.readTime}
              </span>
            </div>

            <div className="mt-7 pt-5 border-t border-[#F0E6D8] flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#231A14]">{featuredPost.author}</p>
                <p className="text-[11px] text-[#766253]">{featuredPost.authorRole}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9B2C25] group-hover:translate-x-1 transition-transform">
                Read <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Article Card Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-white border border-[#E5D8C5]">
          <p className="font-serif text-2xl text-[#231A14]">No articles matched your search</p>
          <p className="text-sm text-[#766253] mt-1">Try searching for Ayodhya, Aarti, Mandir, or Rudraksha.</p>
          <button
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-5 px-5 py-2.5 rounded-full bg-[#9B2C25] text-white text-sm font-medium cursor-pointer"
          >
            Show All Articles
          </button>
        </div>
      ) : (
        <div>
          {showFeaturedBanner && (
            <h2 className="font-serif text-3xl font-semibold text-[#231A14] mb-6">
              More Stories &amp; Guides
            </h2>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {gridPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
