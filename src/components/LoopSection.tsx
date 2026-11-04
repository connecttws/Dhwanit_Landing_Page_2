"use client";

import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";

const loopItems = [
  "1. Work stress builds up through long hours, deadlines and travel.",
  "2. Poor sleep and exhaustion make recovery harder.",
  "3. Cravings and coping habits – sugar, snacks, caffeine, a cigarette or a drink – become the quick way to switch off.",
  "4. Skipped routines and guilt follow, and health slips further down the list.",
  "5. Lower energy and rising stress – and the loop starts again.",
];

export default function LoopSection() {
  return (
    <section id="stress-loop" className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Title & Intro - Exact Copy */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase tracking-wider mb-2.5">
            <RefreshCw className="w-3.5 h-3.5 text-rose-600" />
            <span>The Cycle</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            The Stress–Habit–Health Loop
          </h2>
          <div className="h-1 w-12 bg-rose-500 rounded-full mx-auto mt-3 mb-3"></div>
          <p className="text-sm sm:text-base text-slate-700 font-normal leading-relaxed">
            Most busy professionals are stuck in a loop, not a lack of discipline:
          </p>
        </div>

        {/* 5 Steps Flow */}
        <div className="max-w-2xl mx-auto space-y-2.5">
          {loopItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.4 }}
              className="flex items-center gap-3.5 p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200/90 text-slate-800 text-sm sm:text-base font-medium shadow-2xs hover:bg-white hover:border-rose-300 transition-all"
            >
              <div className="w-7 h-7 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs shrink-0">
                {index + 1}
              </div>
              <span className="leading-relaxed">{item.replace(/^\d+\.\s*/, "")}</span>
            </motion.div>
          ))}
        </div>

        {/* Outro Conclusion - Exact Copy */}
        <div className="mt-8 max-w-2xl mx-auto p-4 sm:p-5 rounded-2xl bg-slate-900 text-white text-center shadow-md">
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
            Each part feeds the others. That’s why fixing only one thing – just the diet, just the gym – rarely lasts.{" "}
            <strong className="text-blue-300 font-semibold block sm:inline mt-1 sm:mt-0">
              We work on the whole loop together.
            </strong>
          </p>
        </div>
      </div>
    </section>
  );
}
