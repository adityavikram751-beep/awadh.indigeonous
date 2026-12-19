"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function NewsletterBanner() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      showToast("Please enter a valid email address.", "info");
      return;
    }
    setSubscribed(true);
    setEmail("");
    showToast("Thank you! You will receive Awadh festival & aarti updates.");
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <div className="rounded-3xl bg-[#9B2C25] text-[#FAF6F0] px-6 sm:px-12 py-12 sm:py-14 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 heritage-pattern pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F6E7D4]/90 mb-2">
              पर्व एवं आरती सूचना • Stay Connected
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight">
              Receive Awadh Festival Alerts &amp; Katha Dates
            </h2>
            <p className="text-sm text-[#F6E7D4]/90 mt-2">
              One thoughtful email each month with upcoming Awadh utsavs, Purnima aarti schedules, and seasonal diya releases.
            </p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#2F523A] text-sm font-semibold">
              <CheckCircle2 className="w-5 h-5" />
              Subscribed to Awadh Updates
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="px-5 py-3.5 rounded-full bg-[#FAF6F0] text-[#231A14] placeholder:text-[#766253] text-sm w-full sm:w-auto sm:min-w-[280px] focus:outline-none focus:ring-2 focus:ring-[#E7D5AD]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#231A14] hover:bg-[#3A2C23] text-[#FAF6F0] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Subscribe
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
