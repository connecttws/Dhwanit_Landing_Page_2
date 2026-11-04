"use client";

import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";

interface WhyAttemptsFailSectionProps {
  onOpenBooking: () => void;
}

export default function WhyAttemptsFailSection({ onOpenBooking }: WhyAttemptsFailSectionProps) {
  return (
    <section className="py-12 sm:py-16 bg-[#f8fafc] border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Title - Exact Copy */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            Why Previous Attempts Haven’t Lasted
          </h2>
          <div className="h-1 w-12 bg-amber-500 rounded-full mx-auto mt-3"></div>
        </div>

        {/* Narrative Cards - Exact 3 Paragraphs */}
        <div className="space-y-3.5 max-w-3xl mx-auto">
          {/* Paragraph 1 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-2xs"
          >
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              You’ve tried eating better, going to the gym and getting your routine back on track. For two or three weeks it works. Then a stressful week, a trip or a deadline arrives – and the old habits return.
            </p>
          </motion.div>

          {/* Paragraph 2 - Core Insight */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="bg-blue-50/70 rounded-2xl p-5 sm:p-6 border border-blue-200 shadow-2xs"
          >
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal">
              <strong className="text-blue-900 font-bold block mb-1 text-base sm:text-lg">
                That’s not a willpower problem.
              </strong>
              Lasting health needs more than another diet chart or workout plan. It needs a system that works with your stress, schedule, body and everyday life.
            </p>
          </motion.div>

          {/* Paragraph 3 - The Cost of Waiting */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="bg-amber-50/70 rounded-2xl p-5 sm:p-6 border border-amber-200 shadow-2xs"
          >
            <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal">
              <strong className="text-amber-900 font-bold block mb-1 text-base sm:text-lg">
                And the cost of waiting is real.
              </strong>
              Every year you postpone, your energy, confidence and health markers can keep moving in the wrong direction – quietly, while you keep saying “from tomorrow”.
            </p>
          </motion.div>
        </div>

        {/* CTA - Exact Copy */}
        <div className="mt-8 sm:mt-10 text-center flex flex-col items-center justify-center gap-2.5">
          <button
            onClick={onOpenBooking}
            className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3.5 sm:py-4 text-base sm:text-lg font-bold shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <CalendarCheck className="w-5 h-5 shrink-0" />
            <span>Book My Complimentary Health Consultation</span>
          </button>
          <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-lg">
            Understand your challenges, explore your options and discover your next steps. No obligation to join.
          </p>
        </div>
      </div>
    </section>
  );
}
