"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  Zap,
  Minus,
  Plus,
  Star,
  ShieldCheck,
  Truck,
  Sparkles,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { Product } from "@/lib/types";
import { useStore } from "@/context/StoreContext";
import { formatINR, discountPercent } from "@/lib/format";

export function ProductDetailClient({ product }: { product: Product }) {
  const router = useRouter();
  const { addToCart, setBuyNow, setCartOpen } = useStore();
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);

  const variant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  const off = discountPercent(variant.price, variant.mrp);

  const handleAddToCart = () => {
    addToCart(product, variant, quantity);
    setCartOpen(true);
  };

  const handleBuyNow = () => {
    setBuyNow(product, variant, quantity);
    router.push("/checkout?mode=buynow");
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
      {/* Left Gallery */}
      <div className="lg:col-span-6 space-y-4">
        <div className="aspect-square rounded-3xl overflow-hidden bg-white border border-[#E5D8C5] shadow-sm relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-2">
            {product.badge && (
              <span className="px-3 py-1 rounded-full bg-[#231A14]/90 text-[#FAF6F0] text-[11px] font-semibold uppercase tracking-wider">
                {product.badge}
              </span>
            )}
            {off > 0 && (
              <span className="px-3 py-1 rounded-full bg-[#9B2C25] text-white text-[11px] font-semibold">
                Save {off}%
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-white border border-[#E5D8C5]">
            <Sparkles className="w-4 h-4 text-[#C56B1F] mx-auto mb-1" />
            <p className="text-[11px] font-semibold text-[#231A14]">Pure Sourcing</p>
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#E5D8C5]">
            <Truck className="w-4 h-4 text-[#9B2C25] mx-auto mb-1" />
            <p className="text-[11px] font-semibold text-[#231A14]">24h Dispatch</p>
          </div>
          <div className="p-3 rounded-xl bg-white border border-[#E5D8C5]">
            <ShieldCheck className="w-4 h-4 text-[#2F523A] mx-auto mb-1" />
            <p className="text-[11px] font-semibold text-[#231A14]">COD Available</p>
          </div>
        </div>
      </div>

      {/* Right Purchase Panel */}
      <div className="lg:col-span-6 space-y-6">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs mb-2">
            <span className="uppercase tracking-[0.15em] font-semibold text-[#9B2C25]">
              {product.category}
            </span>
            <span className="text-[#DFD2BE]">•</span>
            <span className="inline-flex items-center gap-1 text-[#766253]">
              <MapPin className="w-3.5 h-3.5 text-[#C56B1F]" />
              {product.origin}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#231A14] leading-tight">
            {product.name}
          </h1>
          <p className="font-deva text-base text-[#766253] mt-1">
            {product.hindiName}
          </p>

          <div className="mt-3 flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 text-[#C56B1F] fill-[#C56B1F]"
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-[#231A14]">
              {product.rating.toFixed(1)}
            </span>
            <span className="text-xs text-[#766253]">
              ({product.reviewsCount} devotee reviews)
            </span>
          </div>
        </div>

        {/* Pricing */}
        <div className="py-4 border-y border-[#E5D8C5] flex items-baseline gap-3">
          <span className="font-serif text-4xl font-bold text-[#231A14]">
            {formatINR(variant.price)}
          </span>
          {variant.mrp > variant.price && (
            <span className="text-lg text-[#766253] line-through">
              {formatINR(variant.mrp)}
            </span>
          )}
          {off > 0 && (
            <span className="text-xs font-semibold text-[#2F523A] bg-[#E6F0E8] px-2.5 py-1 rounded-full">
              {off}% off • Inclusive of taxes
            </span>
          )}
        </div>

        <p className="text-[15px] text-[#4E3F34] leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Variant Selector */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4E3F34] mb-2.5">
            Choose Pack / Option
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {product.variants.map((v) => {
              const active = v.id === variant.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setSelectedVariantId(v.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? "border-[#9B2C25] bg-[#F6E7D4]/55 ring-1 ring-[#9B2C25]"
                      : "border-[#DFD2BE] bg-white hover:border-[#B48A3E]"
                  }`}
                >
                  <p className="text-sm font-semibold text-[#231A14]">{v.label}</p>
                  <p className="text-xs text-[#614F42] mt-0.5">
                    {formatINR(v.price)}{" "}
                    <span className="line-through opacity-70">{formatINR(v.mrp)}</span>
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quantity & Buttons */}
        <div className="space-y-4 pt-1">
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#4E3F34]">
              Quantity
            </span>
            <div className="inline-flex items-center border border-[#DFD2BE] rounded-full bg-white">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-[#4E3F34] hover:text-[#231A14] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold text-[#231A14]">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                className="w-10 h-10 flex items-center justify-center text-[#4E3F34] hover:text-[#231A14] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <span className="text-xs text-[#2F523A] font-medium inline-flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> In Stock
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={handleAddToCart}
              className="inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#FAF6F0] hover:bg-[#F3ECE1] text-[#9B2C25] border-2 border-[#9B2C25] text-sm font-semibold tracking-wide transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Bag
            </button>
            <button
              onClick={handleBuyNow}
              className="inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#9B2C25] hover:bg-[#7A201B] text-white text-sm font-semibold tracking-wide transition-colors shadow-sm cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              Buy Now — {formatINR(variant.price * quantity)}
            </button>
          </div>
        </div>

        {/* Purity & Shipping Note */}
        <div className="p-4 rounded-xl bg-[#F3ECE1] border border-[#E5D8C5] space-y-2 text-xs text-[#4E3F34]">
          <p>
            <strong className="text-[#231A14]">Purity Promise:</strong> {product.purityNote}
          </p>
          <p>
            <strong className="text-[#231A14]">Dispatch &amp; Delivery:</strong>{" "}
            {product.shippingNote}
          </p>
        </div>
      </div>
    </div>
  );
}
