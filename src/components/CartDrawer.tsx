"use client";

import React from "react";
import Link from "next/link";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

const FREE_SHIPPING_THRESHOLD = 499;

export function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    subtotal,
    totalSavings,
    updateQuantity,
    removeFromCart,
    clearBuyNow,
  } = useStore();

  if (!cartOpen) return null;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#231A14]/45 backdrop-blur-[2px] transition-opacity"
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer panel */}
      <aside className="relative w-full sm:max-w-md bg-[#FAF6F0] h-full shadow-2xl border-l border-[#DFD2BE] flex flex-col animate-fade-up">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E8DCCB] flex items-center justify-between bg-[#F3ECE1]/60">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#231A14] leading-none">
              Your Pooja Bag
            </h2>
            <p className="text-xs text-[#766253] mt-1">
              {cart.reduce((s, i) => s + i.quantity, 0)} sacred items selected
            </p>
          </div>
          <button
            onClick={() => setCartOpen(false)}
            className="w-9 h-9 rounded-full border border-[#DFD2BE] flex items-center justify-center text-[#4E3F34] hover:bg-[#E8DCCB] transition-colors cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-[#F6E7D4]/65 border-b border-[#E8DCCB]">
            <p className="text-xs text-[#4E3F34] mb-1.5 font-medium">
              {remaining > 0 ? (
                <>Add <strong className="text-[#9B2C25]">{formatINR(remaining)}</strong> more for free sacred delivery across Awadh &amp; India.</>
              ) : (
                <span className="text-[#2F523A]">You unlocked <strong>FREE insured delivery</strong> on this order.</span>
              )}
            </p>
            <div className="w-full h-1.5 rounded-full bg-[#E5D8C5] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#C56B1F] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F3ECE1] border border-[#E5D8C5] flex items-center justify-center mb-4">
                <ShoppingBag className="w-7 h-7 text-[#B48A3E]" />
              </div>
              <h3 className="font-serif text-2xl text-[#231A14]">Your bag is empty</h3>
              <p className="text-sm text-[#766253] max-w-xs mt-2 mb-6">
                Explore authentic brass bells, pure sandalwood dhoop, Rudraksha malas, and Ayodhya earthen diyas.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartOpen(false)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9B2C25] hover:bg-[#7A201B] text-white text-sm font-medium transition-colors"
              >
                Explore Pooja Shop
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="flex gap-4 p-3 rounded-xl bg-white border border-[#E8DCCB]"
              >
                <Link
                  href={`/shop/${item.slug}`}
                  onClick={() => setCartOpen(false)}
                  className="w-20 h-20 rounded-lg overflow-hidden shrink-0 border border-[#E8DCCB] bg-[#F3ECE1]"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/shop/${item.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="text-sm font-semibold text-[#231A14] hover:text-[#9B2C25] transition-colors line-clamp-2 leading-snug"
                    >
                      {item.name}
                    </Link>
                    <button
                      onClick={() => removeFromCart(item.productId, item.variantId)}
                      className="text-[#766253] hover:text-[#9B2C25] p-1 cursor-pointer shrink-0"
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-[11px] text-[#766253] mt-0.5">{item.variantLabel}</p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#DFD2BE] rounded-full bg-[#FAF6F0]">
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, -1)}
                        className="w-7 h-7 flex items-center justify-center text-[#4E3F34] hover:text-[#231A14] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-semibold text-[#231A14] min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, 1)}
                        className="w-7 h-7 flex items-center justify-center text-[#4E3F34] hover:text-[#231A14] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-semibold text-[#231A14]">
                        {formatINR(item.price * item.quantity)}
                      </span>
                      {item.mrp > item.price && (
                        <span className="block text-[11px] text-[#766253] line-through">
                          {formatINR(item.mrp * item.quantity)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#E8DCCB] px-6 py-5 bg-[#F3ECE1]/70 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#4E3F34]">Subtotal</span>
              <span className="font-serif text-xl font-semibold text-[#231A14]">
                {formatINR(subtotal)}
              </span>
            </div>
            {totalSavings > 0 && (
              <div className="flex items-center justify-between text-xs text-[#2F523A] font-medium">
                <span>Sacred bundle savings</span>
                <span>− {formatINR(totalSavings)}</span>
              </div>
            )}
            <Link
              href="/checkout"
              onClick={() => {
                clearBuyNow();
                setCartOpen(false);
              }}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#9B2C25] hover:bg-[#7A201B] text-white text-sm font-medium tracking-wide transition-colors shadow-sm"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#766253] pt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2F523A]" />
              <span>Authentic sourcing • Cash on Delivery &amp; UPI available</span>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
