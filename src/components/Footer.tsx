import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Heart } from "lucide-react";
import { BrandMark } from "./BrandMark";

export function Footer() {
  return (
    <footer className="bg-[#1E1611] text-[#E8DCCB] border-t border-[#3A2C23]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#3A2C23]">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark className="w-10 h-10" />
              <div>
                <p className="font-serif text-2xl font-semibold text-[#FAF6F0] leading-none">
                  Awadh
                </p>
                <p className="text-[11px] tracking-[0.14em] text-[#E7D5AD] mt-1">
                  awadh.hindigenous.com
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#C9B8A3] max-w-sm">
              A dignified digital sanctuary celebrating the sacred temples, living festivals,
              and handcrafted pooja samagri of Sultanpur, Ayodhya, Lucknow, Naimisharanya, and Barabanki.
            </p>
            <p className="text-sm text-[#E7D5AD] font-medium pt-1">
              ॥ मंगल भवन अमंगल हारी, द्रवहु सुदसरथ अजिर बिहारी ॥
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#E7D5AD] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C9B8A3]">
              <li><Link href="/" className="hover:text-[#FAF6F0] transition-colors">Home</Link></li>
              <li><Link href="/temples" className="hover:text-[#FAF6F0] transition-colors">Sacred Temples</Link></li>
              <li><Link href="/#videos" className="hover:text-[#FAF6F0] transition-colors">Live Darshan &amp; Videos</Link></li>
              <li><Link href="/events" className="hover:text-[#FAF6F0] transition-colors">Events &amp; Utsav</Link></li>
              <li><Link href="/blog" className="hover:text-[#FAF6F0] transition-colors">Blog &amp; Journal</Link></li>
              <li><Link href="/shop" className="hover:text-[#FAF6F0] transition-colors">Pooja Shop</Link></li>
              <li><Link href="/about" className="hover:text-[#FAF6F0] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#FAF6F0] transition-colors">Contact Desk</Link></li>
            </ul>
          </div>

          {/* Famous Temples */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#E7D5AD] mb-4">
              Awadh Temples
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C9B8A3]">
              <li><Link href="/temples/shri-ram-janmabhoomi-mandir" className="hover:text-[#FAF6F0] transition-colors">Shri Ram Janmabhoomi</Link></li>
              <li><Link href="/temples/hanuman-garhi-ayodhya" className="hover:text-[#FAF6F0] transition-colors">Shri Hanuman Garhi</Link></li>
              <li><Link href="/temples/kanak-bhawan-ayodhya" className="hover:text-[#FAF6F0] transition-colors">Kanak Bhawan, Ayodhya</Link></li>
              <li><Link href="/temples/naimisharanya-chakra-tirtha" className="hover:text-[#FAF6F0] transition-colors">Naimisharanya Chakra Tirtha</Link></li>
              <li><Link href="/temples/chandrika-devi-mandir-lucknow" className="hover:text-[#FAF6F0] transition-colors">Maa Chandrika Devi, Lucknow</Link></li>
              <li><Link href="/temples/lodheshwar-mahadev-barabanki" className="hover:text-[#FAF6F0] transition-colors">Lodheshwar Mahadev</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#E7D5AD] mb-4">
              Seva &amp; Help Desk
            </h3>
            <ul className="space-y-3 text-sm text-[#C9B8A3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E7D5AD] shrink-0 mt-0.5" />
                <span>Vinoba Puri, Sultanpur, Uttar Pradesh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E7D5AD] shrink-0" />
                <a href="tel:+918175022207" className="hover:text-[#FAF6F0] transition-colors">
                  +91 81750 22207
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E7D5AD] shrink-0" />
                <a href="mailto:contact@awadh.hindigenous.com" className="hover:text-[#FAF6F0] transition-colors">
                  contact@awadh.hindigenous.com
                </a>
              </li>
            </ul>
            <div className="mt-5 p-3 rounded-lg bg-[#2A2019] border border-[#3A2C23] text-xs text-[#C9B8A3]">
              Daily Seva Desk: <span className="text-[#FAF6F0] font-medium">7:00 AM – 8:30 PM IST</span>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A89681]">
          <p>© {new Date().getFullYear()} Awadh — awadh.hindigenous.com. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Crafted with devotion <Heart className="w-3.5 h-3.5 text-[#C56B1F] fill-[#C56B1F]" /> for the people of Awadh
          </p>
        </div>
      </div>
    </footer>
  );
}
