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
  { href: "/live", label: "Live Darshan", isLive: true },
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

  return (
    <>
      {/* Subtle heritage announcement bar */}
      <div className="bg-[#231A14] text-[#F3ECE1] text-[11px] sm:text-xs tracking-wide py-2 px-4 text-center">
        <span className="font-deva text-[#E7D5AD] mr-2">॥ जय श्री राम ॥</span>
        <span className="opacity-90">
          Free shipping on Pooja Samagri orders above ₹499 across Awadh &amp; India • Use code{" "}
          <strong className="text-[#E7D5AD] font-semibold">AWADH10</strong>
        </span>
      </div>

      <header
        className={`sticky top-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? "bg-[#FAF6F0]/95 backdrop-blur-md border-[#DFD2BE] shadow-[0_4px_20px_-8px_rgba(35,26,20,0.12)]"
            : "bg-[#FAF6F0]/92 backdrop-blur-sm border-[#E8DCCB]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <BrandMark className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-300 group-hover:scale-105" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#231A14]">
                Awadh
              </span>
              <span className="text-[11px] tracking-[0.14em] uppercase text-[#9B2C25] mt-1 font-medium">
                अवध • Hindigenous
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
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
                  {link.isLive && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
                    </span>
                  )}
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
                    {link.isLive && (
                      <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                    )}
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
    </>
  );
}
