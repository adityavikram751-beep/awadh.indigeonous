"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { products, productCategories } from "@/data/products";
import { ProductCard } from "./ProductCard";

type SortKey = "featured" | "price-asc" | "price-desc" | "rating";

export function ShopCatalog() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortKey>("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const matchQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.hindiName.includes(query.trim()) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    const sorted = [...list];
    if (sortBy === "price-asc") {
      sorted.sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else if (sortBy === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [category, query, sortBy]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E5D8C5] mb-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#766253] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search diya, dhoop, rudraksha, kalash..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#FAF6F0] border border-[#DFD2BE] text-sm text-[#231A14] placeholder:text-[#766253] focus:outline-none focus:border-[#9B2C25]"
            />
          </div>

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <SlidersHorizontal className="w-4 h-4 text-[#766253]" />
            <label htmlFor="sort-select" className="text-xs font-semibold text-[#766253]">
              Sort:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="px-3.5 py-2 rounded-full bg-[#FAF6F0] border border-[#DFD2BE] text-xs sm:text-sm font-medium text-[#231A14] focus:outline-none focus:border-[#9B2C25]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-2 border-t border-[#F0E6D8]">
          {productCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors border cursor-pointer ${
                  active
                    ? "bg-[#231A14] text-[#FAF6F0] border-[#231A14]"
                    : "bg-[#FAF6F0] text-[#4E3F34] border-[#E5D8C5] hover:border-[#B48A3E]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-xs text-[#766253] mb-6 font-medium">
        Showing <strong className="text-[#231A14]">{filtered.length}</strong> sacred products
        {category !== "All" ? ` in ${category}` : ""}
      </p>

      {filtered.length === 0 ? (
        <div className="py-16 text-center rounded-2xl bg-white border border-[#E5D8C5]">
          <p className="font-serif text-2xl text-[#231A14]">No products matched</p>
          <button
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-4 px-5 py-2.5 rounded-full bg-[#9B2C25] text-white text-sm font-medium cursor-pointer"
          >
            Reset Shop Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
