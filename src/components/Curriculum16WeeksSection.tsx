"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

interface Curriculum16WeeksSectionProps {
  onOpenBooking: () => void;
}

const deliverables = [
  {
    title: "Structured assessment",
    desc: "A detailed look at your routine, work, stress, sleep, habits and health history.",
  },
  {
    title: "Weekly 1:1 Virtual Coaching Sessions",
    desc: "16 personalised virtual sessions (one every week), lasting 45–60 minutes each. These sessions are designed to review your progress, address challenges, clear doubts and provide personalised guidance. Sessions are scheduled at a mutually convenient time.",
  },
  {
    title: "Personalised plan",
    desc: "Nutrition, movement, sleep and stress management built around your schedule.",
  },
  {
    title: "Personalised Guided Yoga at Home",
    desc: "3 in-person yoga sessions, each lasting 60 minutes, conducted at your home by a dedicated yoga coach assigned to you. The sessions are tailored to your individual needs, fitness level and goals.",
  },
  {
    title: "Real-life course correction",
    desc: "Travel, festivals, late meetings: we adjust the plan instead of restarting.",
  },
  {
    title: "Weekly Progress Reviews",
    desc: "A structured review every week to track your progress, assess consistency, identify challenges and make necessary adjustments to your personalised plan.",
  },
  {
    title: "Daily WhatsApp Support & Accountability",
    desc: "Ongoing WhatsApp support for resolving doubts, reviewing food pictures and daily updates, providing feedback, and addressing any coaching-related questions or requirements throughout your journey.",
  },
];

export default function Curriculum16WeeksSection({ onOpenBooking }: Curriculum16WeeksSectionProps) {
  return (
    <section id="curriculum" className="py-12 sm:py-16 bg-[#f8fafc] border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Title - Exact Copy */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            What Happens Over 16 Weeks
          </h2>
          <div className="h-1 w-12 bg-blue-600 rounded-full mx-auto mt-3"></div>
        </div>

        {/* 7 Deliverables List */}
        <div className="space-y-3 max-w-3xl mx-auto">
          {deliverables.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.35 }}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-blue-300 transition-all"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why this is different callout - Exact Copy */}
        <div className="mt-8 p-5 rounded-2xl bg-blue-50 border border-blue-200 text-slate-800 max-w-3xl mx-auto text-center sm:text-left">
          <p className="text-xs sm:text-sm leading-relaxed font-normal">
            <strong className="text-blue-950 font-bold block sm:inline mb-1 sm:mb-0 mr-1 text-sm sm:text-base">
              Why this is different from a diet chart:
            </strong>
            you don’t get a plan and are left alone with it. You get a structured system, a coach who adjusts it with you, and routines designed to hold up on your busiest weeks.
          </p>
        </div>
      </div>
    </section>
  );
}
