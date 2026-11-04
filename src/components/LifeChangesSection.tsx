"use client";

import { motion } from "framer-motion";

const shifts = [
  {
    before: "One stressful week destroys your routine.",
    after: "You know how to adjust your habits when work gets demanding.",
  },
  {
    before: "Every craving leads to guilt and another restart.",
    after: "You recognise your triggers and have practical strategies to respond.",
  },
  {
    before: "You depend on someone telling you what to eat.",
    after: "You understand your choices and can make better decisions on your own.",
  },
  {
    before: "Low energy, and worry about where your health is heading.",
    after: "More energy, steadier routines and the confidence of being back in control.",
  },
];

export default function LifeChangesSection() {
  return (
    <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Title - Exact Copy */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            What Changes in Your Life
          </h2>
          <div className="h-1 w-12 bg-emerald-600 rounded-full mx-auto mt-3"></div>
        </div>

        {/* 4 Contrast Rows */}
        <div className="space-y-3 max-w-3xl mx-auto">
          {shifts.map((shift, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.35 }}
              className="bg-slate-50 border border-slate-200/90 rounded-2xl p-4 sm:p-5 shadow-2xs grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-4 items-center"
            >
              {/* Before */}
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                <span className="font-bold text-rose-600 uppercase text-xs shrink-0">Before:</span>
                <span className="leading-relaxed">{shift.before}</span>
              </div>

              {/* After */}
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-900 font-medium bg-white p-3 sm:p-3.5 rounded-xl border border-emerald-200 shadow-2xs">
                <span className="font-bold text-emerald-600 uppercase text-xs shrink-0">After:</span>
                <span className="leading-relaxed">{shift.after}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
