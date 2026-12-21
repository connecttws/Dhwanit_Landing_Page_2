"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Menu, X, CalendarCheck, PhoneCall } from "lucide-react";

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Daily Reality", href: "#daily-reality" },
    { label: "The Stress Loop", href: "#stress-loop" },
    { label: "H.E.A.L. System", href: "#heal-system" },
    { label: "16-Week Journey", href: "#curriculum" },
    { label: "Case Study", href: "#case-study" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Meet Dhwanit", href: "#coach" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-2.5"
            : "bg-slate-50/80 backdrop-blur-sm py-3 sm:py-3.5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2 group min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-sm shadow-blue-600/20 group-hover:scale-105 transition-transform shrink-0">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-heading font-bold text-sm sm:text-base text-slate-900 tracking-tight leading-none group-hover:text-blue-600 transition-colors truncate">
                Dhwanit Garg
              </span>
              <span className="text-[9px] sm:text-[10px] font-semibold text-blue-600 tracking-wide uppercase mt-0.5 whitespace-nowrap">
                Holistic Health
                <span className="hidden xl:inline"> Optimization</span>
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] font-medium text-slate-600">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-blue-600 transition-colors py-1 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs font-semibold shadow-sm shadow-blue-600/20 hover:shadow-blue-600/35 transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
              <span className="sm:hidden">Book Call</span>
              <span className="hidden sm:inline">Book Consultation</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none shrink-0"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[52px] sm:top-[56px] left-0 right-0 z-30 bg-white/98 backdrop-blur-lg border-b border-slate-200 shadow-xl lg:hidden overflow-hidden"
          >
            <div className="px-5 py-4 flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-sm font-medium text-slate-700 hover:text-blue-600 py-1.5 border-b border-slate-100 last:border-0"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full py-2.5 rounded-xl bg-blue-600 text-white font-semibold text-center text-xs sm:text-sm shadow-md"
                >
                  Book My Complimentary Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
