"use client";

import { motion } from "framer-motion";
import { CheckCircle2, CalendarCheck, Trophy } from "lucide-react";

interface HealSystemSectionProps {
  onOpenBooking: () => void;
}

const healCards = [
  {
    letter: "H",
    title: "Health & Habit Decode",
    purpose: "Understand what's holding your health progress back.",
    desc: "We begin with a detailed assessment of your lifestyle, health history, daily routine, stress patterns and existing habits.",
    workOnLabel: "What we'll work on:",
    deliverables: [
      "Detailed health and lifestyle assessment.",
      "Understanding your triggers and behaviour patterns.",
      "Reviewing relevant health reports and body measurements, where appropriate.",
      "Identifying your biggest challenges and health priorities.",
      "Creating your personalised H.E.A.L. action plan.",
    ],
    borderAccent: "border-blue-200 hover:border-blue-400 bg-white",
    letterBg: "bg-blue-600 text-white",
    checkColor: "text-blue-600",
  },
  {
    letter: "E",
    title: "Emotional Response Reset",
    purpose: "Change how you respond to stress and everyday triggers.",
    desc: "Learn to recognise situations that lead to unhealthy choices and develop practical strategies to respond differently.",
    workOnLabel: "What we'll work on:",
    deliverables: [
      "Identifying emotional and situational triggers.",
      "Understanding stress-related eating and other coping patterns.",
      "Developing healthier responses to difficult situations.",
      "Practising simple stress-management and reset techniques.",
      "Building strategies for handling cravings and challenging days.",
    ],
    borderAccent: "border-indigo-200 hover:border-indigo-400 bg-white",
    letterBg: "bg-indigo-600 text-white",
    checkColor: "text-indigo-600",
  },
  {
    letter: "A",
    title: "Active Body Restoration",
    purpose: "Rebuild your health through personalised daily habits.",
    desc: "Implement a practical health routine that combines nutrition, movement, yoga, sleep and recovery around your schedule.",
    workOnLabel: "What you'll receive:",
    deliverables: [
      "Personalised nutrition and meal-planning guidance.",
      "Guided yoga sessions tailored to your needs.",
      "Practical movement and exercise recommendations.",
      "Sleep and recovery strategies.",
      "Regular guidance and adjustments based on your progress.",
    ],
    borderAccent: "border-sky-200 hover:border-sky-400 bg-white",
    letterBg: "bg-sky-600 text-white",
    checkColor: "text-sky-600",
  },
  {
    letter: "L",
    title: "Lifestyle Lock-In",
    purpose: "Make your progress sustainable, even when life gets demanding.",
    desc: "Build the skills and routines needed to maintain consistency during deadlines, travel, celebrations and unpredictable work schedules.",
    workOnLabel: "What we'll work on:",
    deliverables: [
      "Creating your personal minimum baseline for busy days.",
      "Developing strategies for travel, social events and demanding weeks.",
      "Recognising early warning signs when old patterns return.",
      "Building a personalised 72-hour recovery plan for setbacks.",
      "Creating a long-term lifestyle and independence plan.",
    ],
    borderAccent: "border-emerald-200 hover:border-emerald-400 bg-white",
    letterBg: "bg-emerald-600 text-white",
    checkColor: "text-emerald-600",
  },
];

export default function HealSystemSection({ onOpenBooking }: HealSystemSectionProps) {
  return (
    <section id="heal-system" className="py-12 sm:py-16 bg-[#f8fafc] border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Title & Subtitle - Exact Copy */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            The H.E.A.L. Holistic Transformation System™
          </h2>
          <div className="h-1 w-12 bg-blue-600 rounded-full mx-auto mt-3 mb-3"></div>
          <p className="text-sm sm:text-base text-slate-600 font-normal">
            A structured 16-week journey designed around your health, habits, work and lifestyle.
          </p>
        </div>

        {/* 4 Distinct Cards (H, E, A, L) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {healCards.map((card, index) => (
            <motion.div
              key={card.letter}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className={`rounded-2xl sm:rounded-3xl border-2 p-5 sm:p-7 transition-all shadow-xs hover:shadow-sm flex flex-col justify-between ${card.borderAccent}`}
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-10 h-10 rounded-xl ${card.letterBg} flex items-center justify-center font-bold text-lg shadow-xs shrink-0`}>
                    {card.letter}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-tight">
                    {card.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base font-semibold text-slate-900 mb-1.5 leading-snug">
                  {card.purpose}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 mb-4 leading-relaxed font-normal">
                  {card.desc}
                </p>

                <div className="pt-3.5 border-t border-slate-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-800 block mb-2.5">
                    {card.workOnLabel}
                  </span>
                  <ul className="space-y-2">
                    {card.deliverables.map((item, dIndex) => (
                      <li key={dIndex} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${card.checkColor}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* The Outcome Box - Exact Copy */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-slate-900 text-white shadow-md max-w-4xl mx-auto flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center shrink-0 mt-0.5">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-300 block mb-1">
              The Outcome
            </span>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-normal">
              You don't just receive another diet chart or workout routine. <strong>You develop a personalised system</strong> to understand your habits, make healthier choices, manage demanding periods and sustain your health progress with greater confidence.
            </p>
          </div>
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
