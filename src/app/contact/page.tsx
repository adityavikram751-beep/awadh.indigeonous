import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact & Seva Desk — Awadh",
  description:
    "Reach Awadh (awadh.hindigenous.com) at Vinoba Puri, Sultanpur, Uttar Pradesh or call +91 81750 22207 for temple info, event listings, and pooja samagri orders.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#FAF6F0]">
      <section className="bg-[#F3ECE1] border-b border-[#E5D8C5] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#9B2C25] mb-2">
            संपर्क एवं सेवा केंद्र • Contact Desk
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#231A14]">
            We’re Here to Assist You
          </h1>
          <p className="text-base text-[#614F42] mt-3 max-w-2xl leading-relaxed">
            Whether you need help with an order, wish to share a local Ram Katha or festival
            in your town, or want guidance visiting Awadh’s temples — our team is glad to help.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Office Cards */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="p-6 rounded-2xl bg-[#231A14] text-[#FAF6F0] space-y-4">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#E7D5AD]">
                Direct Seva Desk
              </p>
              <div className="space-y-3 text-sm text-[#EAE0D2]">
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#E7D5AD] shrink-0" />
                  <a href="tel:+918175022207" className="hover:text-white transition-colors font-medium">
                    +91 81750 22207
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#E7D5AD] shrink-0" />
                  <a href="mailto:contact@awadh.hindigenous.com" className="hover:text-white transition-colors break-all">
                    contact@awadh.hindigenous.com
                  </a>
                </p>
                <p className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#E7D5AD] shrink-0 mt-0.5" />
                  <span>Monday – Sunday<br />7:00 AM – 8:30 PM IST</span>
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E5D8C5] space-y-2">
              <div className="flex items-center gap-2 text-[#9B2C25] text-xs font-semibold uppercase tracking-wider">
                <MapPin className="w-4 h-4" />
                Head Office &amp; Dispatch Desk
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#231A14]">
                Vinoba Puri, Sultanpur
              </h3>
              <p className="text-sm text-[#614F42] leading-relaxed">
                Vinoba Puri, Sultanpur, Uttar Pradesh
              </p>
              <p className="text-xs text-[#766253] pt-1">
                Domain: <span className="font-semibold text-[#231A14]">awadh.hindigenous.com</span>
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E5D8C5] space-y-2">
              <div className="flex items-center gap-2 text-[#C56B1F] text-xs font-semibold uppercase tracking-wider">
                <MapPin className="w-4 h-4" />
                Regional Coverage
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#231A14]">
                Across Awadh, UP
              </h3>
              <p className="text-sm text-[#614F42] leading-relaxed">
                Serving devotees and families across Sultanpur, Ayodhya, Lucknow,
                Naimisharanya (Sitapur), and Barabanki.
              </p>
            </div>
          </aside>

          {/* Right Form & FAQ */}
          <div className="lg:col-span-8">
            <ContactFormClient />
          </div>
        </div>
      </section>
    </div>
  );
}
