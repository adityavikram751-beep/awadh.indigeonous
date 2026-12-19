"use client";

import React, { useMemo, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ShieldCheck,
  ArrowLeft,
  CreditCard,
  Smartphone,
  Banknote,
  Tag,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const isBuyNowMode = searchParams.get("mode") === "buynow";

  const { cart, buyNowItem, clearCart, clearBuyNow, showToast } = useStore();

  const items = useMemo(() => {
    if (isBuyNowMode && buyNowItem) return [buyNowItem];
    return cart;
  }, [isBuyNowMode, buyNowItem, cart]);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= 499 || subtotal === 0 ? 0 : 59;

  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const grandTotal = Math.max(0, subtotal - discount + shipping);

  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "Sultanpur",
    pincode: "",
    notes: "",
  });

  const [orderPlaced, setOrderPlaced] = useState<{
    orderId: string;
    total: number;
    method: string;
    name: string;
    city: string;
  } | null>(null);

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === "AWADH10") {
      setPromoApplied(true);
      showToast("Promo AWADH10 applied! 10% sacred discount added.");
    } else {
      showToast("Try code AWADH10 for 10% off.", "info");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || form.phone.trim().length < 10 || !form.address.trim()) {
      showToast("Please complete your name, phone, and full delivery address.", "info");
      return;
    }
    const orderId = `AWD-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({
      orderId,
      total: grandTotal,
      method:
        paymentMethod === "upi"
          ? "UPI / QR Payment"
          : paymentMethod === "card"
            ? "Debit / Credit Card"
            : "Cash on Delivery",
      name: form.name.trim(),
      city: form.city,
    });
    if (isBuyNowMode) {
      clearBuyNow();
    } else {
      clearCart();
    }
    showToast(`Order ${orderId} confirmed!`);
  };

  if (orderPlaced) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 sm:py-24 text-center">
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-[#E5D8C5] shadow-sm space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#E6F0E8] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9 text-[#2F523A]" />
          </div>
          <p className="font-deva text-base text-[#9B2C25]">
            ॥ शुभारंभ एवं धन्यवाद ॥
          </p>
          <h1 className="font-serif text-4xl font-semibold text-[#231A14]">
            Order Confirmed
          </h1>
          <p className="text-sm text-[#614F42] leading-relaxed">
            Thank you, <strong>{orderPlaced.name}</strong>. Your sacred pooja samagri order is
            being prepared gently at our Vinoba Puri, Sultanpur dispatch desk. For quick help,
            call <a href="tel:+918175022207" className="font-semibold text-[#9B2C25]">+91 81750 22207</a>.
          </p>

          <div className="p-5 rounded-2xl bg-[#F3ECE1] border border-[#DFD2BE] grid grid-cols-1 sm:grid-cols-3 gap-4 text-left text-xs">
            <div>
              <p className="text-[#766253] uppercase tracking-wider font-semibold">Order ID</p>
              <p className="font-mono text-sm font-bold text-[#9B2C25] mt-1">{orderPlaced.orderId}</p>
            </div>
            <div>
              <p className="text-[#766253] uppercase tracking-wider font-semibold">Amount Paid</p>
              <p className="text-sm font-bold text-[#231A14] mt-1">{formatINR(orderPlaced.total)}</p>
            </div>
            <div>
              <p className="text-[#766253] uppercase tracking-wider font-semibold">Payment</p>
              <p className="text-sm font-bold text-[#231A14] mt-1">{orderPlaced.method}</p>
            </div>
          </div>

          <p className="text-xs text-[#766253]">
            Expected delivery to <strong>{orderPlaced.city}</strong>: 2–4 working days.
          </p>

          <div className="pt-3 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="px-6 py-3 rounded-full bg-[#9B2C25] hover:bg-[#7A201B] text-white text-sm font-semibold transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              href="/"
              className="px-6 py-3 rounded-full border border-[#DFD2BE] bg-[#FAF6F0] hover:bg-[#F3ECE1] text-[#231A14] text-sm font-semibold transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-[#231A14]">
          Your checkout bag is empty
        </h1>
        <p className="text-sm text-[#766253] mt-2 mb-6">
          Browse our pure pooja samagri collection and select items to continue.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#9B2C25] text-white text-sm font-semibold"
        >
          Visit Pooja Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <Link
        href="/shop"
        className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#766253] hover:text-[#9B2C25] mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Shop
      </Link>

      <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#231A14] mb-8">
        Checkout
      </h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Left Form */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E5D8C5] space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#231A14]">
              Delivery Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="10-digit mobile number"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                Email (for order receipt)
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                Street Address &amp; Landmark *
              </label>
              <textarea
                required
                rows={2}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="House no., mohalla/colony, near temple or landmark"
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                  City / District
                </label>
                <select
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
                >
                  <option value="Sultanpur">Sultanpur</option>
                  <option value="Ayodhya">Ayodhya</option>
                  <option value="Lucknow">Lucknow</option>
                  <option value="Barabanki">Barabanki</option>
                  <option value="Sitapur">Sitapur / Naimisharanya</option>
                  <option value="Gonda">Gonda</option>
                  <option value="Ambedkar Nagar">Ambedkar Nagar</option>
                  <option value="Other City (India)">Other City (All India)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                  PIN Code *
                </label>
                <input
                  type="text"
                  required
                  value={form.pincode}
                  onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                  placeholder="e.g. 226010 or 224123"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E5D8C5] space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[#231A14]">
              Payment Method
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: "upi", label: "UPI / PhonePe / GPay", icon: Smartphone },
                { id: "card", label: "Credit / Debit Card", icon: CreditCard },
                { id: "cod", label: "Cash on Delivery", icon: Banknote },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id as "upi" | "card" | "cod")}
                    className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#9B2C25] bg-[#F6E7D4]/55 ring-1 ring-[#9B2C25]"
                        : "border-[#DFD2BE] bg-[#FAF6F0] hover:border-[#B48A3E]"
                    }`}
                  >
                    <Icon className="w-5 h-5 text-[#9B2C25] mb-2" />
                    <p className="text-xs font-semibold text-[#231A14] leading-snug">
                      {opt.label}
                    </p>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#766253] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2F523A]" />
              Demo checkout experience — no real card or UPI money is charged.
            </p>
          </div>
        </div>

        {/* Right Summary */}
        <aside className="lg:col-span-5">
          <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E5D8C5] sticky top-28 space-y-5">
            <h2 className="font-serif text-2xl font-semibold text-[#231A14]">
              Order Summary
            </h2>

            <div className="divide-y divide-[#F0E6D8] max-h-72 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variantId}`} className="py-3 flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover border border-[#E5D8C5] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#231A14] line-clamp-1">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#766253]">
                      {item.variantLabel} × {item.quantity}
                    </p>
                    <p className="text-sm font-semibold text-[#9B2C25] mt-1">
                      {formatINR(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo */}
            <div className="flex gap-2 pt-2 border-t border-[#E5D8C5]">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#766253] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (AWADH10)"
                  className="w-full pl-9 pr-3 py-2 rounded-full bg-[#FAF6F0] border border-[#DFD2BE] text-xs uppercase focus:outline-none focus:border-[#9B2C25]"
                />
              </div>
              <button
                type="button"
                onClick={applyPromo}
                className="px-4 py-2 rounded-full bg-[#231A14] text-white text-xs font-semibold cursor-pointer hover:bg-[#3A2C23]"
              >
                Apply
              </button>
            </div>

            {/* Totals */}
            <div className="space-y-2 text-sm pt-2 border-t border-[#E5D8C5]">
              <div className="flex justify-between text-[#614F42]">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-[#2F523A] font-medium">
                  <span>Promo (AWADH10)</span>
                  <span>− {formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#614F42]">
                <span>Shipping</span>
                <span>{shipping === 0 ? <strong className="text-[#2F523A]">FREE</strong> : formatINR(shipping)}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#DFD2BE] text-[#231A14] font-semibold">
                <span className="font-serif text-xl">Total</span>
                <span className="font-serif text-2xl font-bold">{formatINR(grandTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 px-6 rounded-full bg-[#9B2C25] hover:bg-[#7A201B] text-white text-sm font-semibold tracking-wide transition-colors cursor-pointer shadow-sm"
            >
              Place Order • {formatINR(grandTotal)}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="bg-[#FAF6F0] min-h-[70vh]">
      <Suspense fallback={<div className="p-16 text-center text-sm text-[#766253]">Loading checkout...</div>}>
        <CheckoutContent />
      </Suspense>
    </div>
  );
}
