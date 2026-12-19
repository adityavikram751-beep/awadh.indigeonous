"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { useStore } from "@/context/StoreContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/temples", label: "Temples" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Blog" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, setCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const tickerItems = (
    <div className="flex items-center gap-8 sm:gap-12 pr-8 sm:pr-12 whitespace-nowrap">
      <span>
        <span className="font-deva text-[#E7D5AD] mr-2">॥ जय श्री राम ॥</span>
        Free shipping on all Pooja Samagri orders across Awadh &amp; India
      </span>
      <span className="text-[#E7D5AD]">•</span>
      <span>
        Use code <strong className="text-[#E7D5AD] font-semibold">AWADH10</strong> for 10% off your order
      </span>
      <span className="text-[#E7D5AD]">•</span>
      <span>
        <span className="font-deva text-[#E7D5AD] mr-2">॥ अवध ॥</span>
        Vinoba Puri, Sultanpur, UP • Call{" "}
        <a href="tel:+918175022207" className="text-[#E7D5AD] font-semibold hover:underline">
          +91 81750 22207
        </a>
      </span>
      <span className="text-[#E7D5AD]">•</span>
    </div>
  );

  return (
    <div className="fixed top-0 left-0 right-0 z-40">
      {/* Fixed continuous scrolling announcement bar */}
      <div className="bg-[#231A14] text-[#F3ECE1] text-[11px] sm:text-xs tracking-wide h-8 sm:h-9 flex items-center overflow-hidden border-b border-[#3A2C23]">
        <div className="animate-marquee">
          {tickerItems}
          {tickerItems}
        </div>
      </div>

      <header
        className={`transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#FAF6F0]/98 backdrop-blur-md border-[#DFD2BE] shadow-[0_6px_24px_-8px_rgba(35,26,20,0.16)]"
            : "bg-[#FAF6F0]/95 backdrop-blur-sm border-[#E8DCCB]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <BrandMark className="w-8 h-8 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105 shrink-0" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg sm:text-2xl font-semibold tracking-tight text-[#231A14]">
                Awadh
              </span>
              <span className="text-[9.5px] sm:text-[11px] tracking-[0.12em] uppercase text-[#9B2C25] mt-0.5 sm:mt-1 font-medium whitespace-nowrap">
                अवध • Hindigenous
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative inline-flex items-center gap-1.5 text-[13.5px] font-medium tracking-wide transition-colors py-1 whitespace-nowrap ${
                    active ? "text-[#9B2C25]" : "text-[#4E3F34] hover:text-[#231A14]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9B2C25] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#DFD2BE] bg-[#F3ECE1]/80 hover:bg-[#E8DCCB] text-[#231A14] transition-colors text-sm font-medium cursor-pointer"
              aria-label={`Open shopping bag with ${totalItems} items`}
            >
              <ShoppingBag className="w-4 h-4 text-[#9B2C25]" />
              <span className="hidden sm:inline">Bag</span>
              {totalItems > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#9B2C25] text-white text-[11px] font-semibold inline-flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DFD2BE] text-[#231A14] hover:bg-[#F3ECE1] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E8DCCB] bg-[#FAF6F0] px-4 pt-3 pb-6 shadow-lg">
            <nav className="flex flex-col space-y-1">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-2.5 rounded-lg text-base font-medium transition-colors flex items-center gap-2 ${
                      active
                        ? "bg-[#F3ECE1] text-[#9B2C25]"
                        : "text-[#4E3F34] hover:bg-[#F3ECE1]/60 hover:text-[#231A14]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-[#E8DCCB] flex items-center justify-between text-xs text-[#766253]">
              <span>Sultanpur • Ayodhya • Lucknow</span>
              <span className="text-[#9B2C25] font-medium">ॐ नमः शिवाय</span>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
