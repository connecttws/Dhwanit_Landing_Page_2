"use client";

import { motion } from "framer-motion";
import { CalendarCheck, Award } from "lucide-react";

interface CoachSectionProps {
  onOpenBooking: () => void;
}

export default function CoachSection({ onOpenBooking }: CoachSectionProps) {
  return (
    <section id="coach" className="py-12 sm:py-16 bg-slate-900 text-white border-t border-slate-800">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-6 sm:gap-10 items-center">
          {/* Coach Avatar Emblem */}
          <div className="shrink-0 text-center">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl sm:rounded-3xl bg-gradient-to-tr from-blue-700 via-indigo-600 to-blue-500 p-1 shadow-xl mx-auto mb-3">
              <div className="w-full h-full rounded-[18px] sm:rounded-[22px] bg-slate-950 flex flex-col items-center justify-center text-white">
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-blue-300">
                  DG
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-0.5">
                  Coach
                </span>
              </div>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-medium">
              <Award className="w-3.5 h-3.5" />
              <span>Founder, The Fitness Motivation Spot</span>
            </div>
          </div>

          {/* Coach Bio - Exact Copy */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
              Meet Your Coach – Dhwanit Garg
            </h2>
            <p className="text-xs sm:text-sm text-blue-400 font-medium mt-1 mb-4">
              Holistic Health Optimization Expert | Founder, The Fitness Motivation Spot
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              I'm Dhwanit Garg, a Holistic Health Optimization Expert, former advocate and founder of The Fitness Motivation Spot. With a background in nutrition and lifestyle management and certification in personal training, I help busy professionals break the stress–habit–health loop that keeps undoing their health progress. I understand that demanding careers, deadlines, irregular schedules and constant pressure can make healthy habits difficult to sustain. That's why my approach goes beyond diet charts and workout plans. Through my H.E.A.L. Holistic Transformation System™, I combine personalised nutrition, yoga, movement, stress management and sustainable lifestyle strategies to help you understand your behaviour patterns, overcome everyday barriers and build habits that hold up even during your busiest periods. My philosophy is simple: you shouldn't have to put your career or life on hold to take care of your health.
            </p>

            {/* CTA - Exact Copy */}
            <div className="mt-6 flex flex-col sm:flex-row items-center gap-2.5">
              <button
                onClick={onOpenBooking}
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white px-6 sm:px-8 py-3.5 text-sm sm:text-base font-bold shadow-lg transition-all cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Book My Complimentary Health Consultation</span>
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-2">
              Understand your challenges, explore your options and discover your next steps. No obligation to join.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
