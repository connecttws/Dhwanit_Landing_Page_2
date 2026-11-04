"use client";

import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";

interface FinalCtaSectionProps {
  onOpenBooking: () => void;
}

export default function FinalCtaSection({ onOpenBooking }: FinalCtaSectionProps) {
  return (
    <section className="py-12 sm:py-16 bg-[#f8fafc] border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-200 max-w-3xl mx-auto">
          {/* Title - Exact Copy */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-snug">
            Find out what’s keeping you stuck in the same health cycle.
          </h2>

          {/* Subtext - Exact Copy */}
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed font-normal">
            In your free consultation, we’ll understand your lifestyle, identify your biggest challenges and discuss practical next steps – <strong className="text-slate-900 font-semibold">so you know exactly where to begin.</strong>
          </p>

          {/* Action Button - Exact Copy */}
          <div className="mt-8 flex flex-col items-center justify-center gap-2.5">
            <button
              onClick={onOpenBooking}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-blue-600 hover:bg-blue-700 px-6 sm:px-8 py-3.5 sm:py-4 text-base sm:text-lg font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <CalendarCheck className="w-5 h-5 shrink-0" />
              <span>Book My Complimentary Health Consultation</span>
            </button>
            <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-md">
              Understand your challenges, explore your options and discover your next steps. No obligation to join.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
