"use client";

import { motion } from "framer-motion";
import { CheckCircle2, UserCheck } from "lucide-react";

const criteria = [
  "You're an advocate, corporate lawyer, consultant, manager or entrepreneur managing a demanding schedule.",
  "Work stress, deadlines and irregular routines are affecting your eating, sleep and exercise habits.",
  "You struggle with stress-related eating, cravings, inconsistent routines or unhealthy coping patterns.",
  "You've tried diets and fitness plans but find it difficult to stay consistent.",
  "You're concerned about weight gain, low energy or health markers and want a more structured approach.",
  "You're ready to make sustainable lifestyle changes with personalised guidance and accountability.",
];

export default function TargetAudienceSection() {
  return (
    <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Title & Intro - Exact Copy */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2.5">
            <UserCheck className="w-3.5 h-3.5 text-blue-600" />
            <span>Target Audience</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            Who Is This Program For?
          </h2>
          <div className="h-1 w-12 bg-blue-600 rounded-full mx-auto mt-3 mb-3"></div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal max-w-2xl mx-auto">
            The <strong className="text-slate-900 font-semibold">H.E.A.L. Holistic Transformation System™</strong> is designed for busy professionals who want to take control of their health without putting their careers or personal lives on hold.
          </p>
        </div>

        {/* 6 Bullet Points Card - Exact Copy */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl sm:rounded-3xl p-5 sm:p-7 max-w-2xl mx-auto shadow-2xs">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-4">
            This program may be right for you if:
          </h3>
          <ul className="space-y-3">
            {criteria.map((item, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.3 }}
                className="flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Closing Line - Exact Copy */}
        <p className="mt-6 sm:mt-8 text-center text-xs sm:text-sm text-slate-600 font-normal max-w-xl mx-auto leading-relaxed">
          If you're ready to stop repeatedly restarting and build health habits that work with your real life, <strong className="text-slate-900 font-semibold">H.E.A.L. is designed to help you get there.</strong>
        </p>
      </div>
    </section>
  );
}
