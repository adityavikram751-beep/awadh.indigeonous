"use client";

import React, { useState } from "react";
import { CheckCircle2, ChevronDown, Send } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const faqs = [
  {
    q: "How fast do you deliver Pooja Samagri within Sultanpur, Ayodhya & Lucknow?",
    a: "Orders placed before 3 PM are dispatched from our Vinoba Puri, Sultanpur desk. Standard delivery takes 1–2 days across Awadh and 3–5 days across India. For urgent help, call +91 81750 22207.",
  },
  {
    q: "Are your event passes really free?",
    a: "Yes. Community Saryu Maha Aartis, Ram Kathas, and guided Naimisharanya Parikramas hosted with our partner trusts are complimentary. Registration simply helps us reserve seating and eco-friendly deepdaan kits.",
  },
  {
    q: "Do you accept Cash on Delivery (COD) and bulk temple/wedding orders?",
    a: "Yes, COD and UPI are supported on all regular orders. For Griha Pravesh, Ramcharitmanas gifts, or wedding return favours (25+ boxes), use the contact form below for artisan pricing.",
  },
  {
    q: "How can we list a local temple event or Bhagwat Katha in Awadh?",
    a: "Select 'Submit Temple / Event Listing' in the form topic and share your date, venue, and organizer contact. Our editorial volunteers verify and publish genuine community programmes for free.",
  },
];

export function ContactFormClient() {
  const { showToast } = useStore();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    topic: "General Inquiry",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      showToast("Please enter your name and message.", "info");
      return;
    }
    setSent(true);
    showToast("Message received! Our Seva Desk will reply shortly.");
  };

  return (
    <div className="space-y-16">
      <div className="p-6 sm:p-9 rounded-3xl bg-white border border-[#E5D8C5] shadow-sm">
        {sent ? (
          <div className="py-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#E6F0E8] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9 text-[#2F523A]" />
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#231A14]">
              Thank You for Reaching Out
            </h2>
            <p className="text-sm text-[#614F42] max-w-md mx-auto leading-relaxed">
              Namaskar <strong>{form.name}</strong>. Your inquiry regarding{" "}
              <strong>{form.topic}</strong> has been logged with our Seva Desk. We typically respond
              within 12 working hours.
            </p>
            <button
              onClick={() => {
                setSent(false);
                setForm({ name: "", phone: "", email: "", topic: "General Inquiry", message: "" });
              }}
              className="mt-2 px-6 py-2.5 rounded-full bg-[#9B2C25] text-white text-sm font-semibold cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-[#231A14]">
                Send a Message to Our Seva Desk
              </h2>
              <p className="text-sm text-[#614F42] mt-1">
                Ask about temple timings, bulk pooja kits, or local event listings across Awadh.
              </p>
            </div>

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
                  placeholder="e.g. Ashish Pandey"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                  Inquiry Topic
                </label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
                >
                  <option>General Inquiry</option>
                  <option>Shop Order / Delivery Help</option>
                  <option>Bulk / Wedding Pooja Hampers</option>
                  <option>Temple Darshan &amp; Travel Guide</option>
                  <option>Submit Temple / Event Listing</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4E3F34] mb-1.5">
                Message *
              </label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Write your question or request clearly..."
                className="w-full px-4 py-3 rounded-xl bg-[#FAF6F0] border border-[#DFD2BE] text-sm focus:outline-none focus:border-[#9B2C25]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#9B2C25] hover:bg-[#7A201B] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        )}
      </div>

      {/* FAQ Accordion */}
      <div>
        <h2 className="font-serif text-3xl font-semibold text-[#231A14] mb-5">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={i}
                className="rounded-2xl bg-white border border-[#E5D8C5] overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-semibold text-sm text-[#231A14] cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#9B2C25] shrink-0 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#614F42] leading-relaxed border-t border-[#F0E6D8] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
