"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag, Star } from "lucide-react";
import { Product } from "@/lib/types";
import { formatINR, discountPercent } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const defaultVariant = product.variants[0];
  const off = discountPercent(defaultVariant.price, defaultVariant.mrp);

  return (
    <div className="group flex flex-col h-full rounded-2xl overflow-hidden bg-white border border-[#E5D8C5] hover:border-[#B48A3E] shadow-[0_2px_12px_-4px_rgba(35,26,20,0.06)] hover:shadow-[0_14px_34px_-12px_rgba(35,26,20,0.14)] transition-all duration-300">
      <Link href={`/shop/${product.slug}`} className="relative aspect-square overflow-hidden bg-[#F3ECE1] block">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-full bg-[#231A14]/90 text-[#FAF6F0] text-[10px] font-semibold tracking-wider uppercase">
              {product.badge}
            </span>
          )}
          {off > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-[#9B2C25] text-white text-[10px] font-semibold">
              {off}% OFF
            </span>
          )}
        </div>
      </Link>

      <div className="flex-1 flex flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#766253] mb-1">
          <span className="uppercase tracking-wider font-medium text-[#9B2C25]">
            {product.category}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#231A14]">
            <Star className="w-3 h-3 text-[#C56B1F] fill-[#C56B1F]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <Link href={`/shop/${product.slug}`} className="block">
          <h3 className="font-serif text-xl font-semibold text-[#231A14] leading-snug group-hover:text-[#9B2C25] transition-colors line-clamp-2">
            {product.name}
          </h3>
          <p className="font-deva text-[11.5px] text-[#766253] mt-0.5">
            {product.hindiName}
          </p>
        </Link>

        <div className="mt-auto pt-4 flex items-end justify-between gap-3 border-t border-[#F0E6D8]">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-[#231A14]">
                {formatINR(defaultVariant.price)}
              </span>
              {defaultVariant.mrp > defaultVariant.price && (
                <span className="text-xs text-[#766253] line-through">
                  {formatINR(defaultVariant.mrp)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#766253] mt-0.5">{defaultVariant.label}</p>
          </div>

          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product, defaultVariant, 1);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6F0] hover:bg-[#9B2C25] text-[#9B2C25] hover:text-white border border-[#9B2C25]/40 hover:border-[#9B2C25] text-xs font-semibold transition-all duration-200 cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
