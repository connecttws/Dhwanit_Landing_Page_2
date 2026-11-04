"use client";

import { motion } from "framer-motion";
import { Coffee, UtensilsCrossed, ZapOff, Moon, Smartphone, HeartHandshake } from "lucide-react";

const dayMoments = [
  {
    time: "8:30 AM",
    text: "Tea and biscuits. No time for breakfast.",
    icon: Coffee,
  },
  {
    time: "2:30 PM",
    text: "Lunch is late again. Meetings took over.",
    icon: UtensilsCrossed,
  },
  {
    time: "6:00 PM",
    text: "Exhausted. Another coffee to get through the day.",
    icon: ZapOff,
  },
  {
    time: "10:00 PM",
    text: "Finally, some time for yourself. Food, scrolling or another unhealthy habit.",
    icon: Smartphone,
  },
  {
    time: "11:40 PM",
    text: "“I’ll start taking care of myself tomorrow.”",
    icon: Moon,
  },
];

export default function DailyRealitySection() {
  return (
    <section id="daily-reality" className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Title - Exact Copy */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            Does This Look Like Your Day?
          </h2>
          <div className="h-1 w-12 bg-blue-600 rounded-full mx-auto mt-3"></div>
        </div>

        {/* Crisp Timeline Cards - Exactly the 5 User Bullets */}
        <div className="space-y-3 max-w-2xl mx-auto">
          {dayMoments.map((moment, index) => {
            const Icon = moment.icon;
            return (
              <motion.div
                key={moment.time}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                className="flex items-center gap-3.5 bg-slate-50 border border-slate-200/90 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 hover:border-blue-300 hover:bg-white transition-all shadow-2xs"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center shrink-0 shadow-xs">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="flex-1 flex flex-col sm:flex-row sm:items-center justify-between gap-0.5 sm:gap-4">
                  <span className="text-xs sm:text-sm font-bold text-blue-700 font-mono shrink-0">
                    {moment.time}
                  </span>
                  <span className="text-sm sm:text-base font-medium text-slate-800 flex-1">
                    {moment.text}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Empathy Callout - Exact Copy */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white shadow-lg text-center max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-center gap-1.5 mb-2 text-blue-300">
            <HeartHandshake className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">A Realistic Perspective</span>
          </div>
          <p className="text-base sm:text-lg font-bold text-white leading-relaxed">
            If this feels familiar, you’re not alone – and you’re not lazy.
          </p>
          <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed font-normal">
            You’re worn out, and no plan was ever built around your real life.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
