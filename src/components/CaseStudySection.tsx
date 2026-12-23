"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";

interface CaseStudySectionProps {
  onOpenBooking: () => void;
}

export default function CaseStudySection({ onOpenBooking }: CaseStudySectionProps) {
  return (
    <section id="case-study" className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Title - Exact Copy */}
        <div className="text-center mb-8 sm:mb-10">
          <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2.5">
            Real Transformation
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            Client Transformation Story
          </h2>
          <div className="h-1 w-12 bg-blue-600 rounded-full mx-auto mt-3"></div>
        </div>

        {/* Goura Das Case Study Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-slate-50 border border-slate-200/90 rounded-2xl sm:rounded-3xl p-5 sm:p-7 max-w-3xl mx-auto shadow-xs"
        >
          {/* Client Photo + Headline */}
          <div className="border-b border-slate-200 pb-5 mb-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-5 text-center sm:text-left">
            <div className="relative w-28 h-36 sm:w-32 sm:h-40 shrink-0 rounded-2xl overflow-hidden border-2 border-white shadow-md bg-slate-200">
              <Image
                src="/WhatsApp%20Image%202026-12-23%20at%2010.23.36.jpeg"
                alt="Goura Das - Client Transformation Story"
                fill
                className="object-cover object-top"
                sizes="(max-width: 640px) 112px, 128px"
              />
            </div>
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold uppercase tracking-wider mb-2">
                Client Spotlight
              </span>
              <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 leading-snug">
                Goura Das — From Stress-Driven Smoking → To Healthier Responses to Stress
              </h3>
            </div>
          </div>

          <div className="space-y-3">
            {/* Before */}
            <div className="p-4 sm:p-4.5 rounded-xl bg-white border border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider text-rose-700 block mb-1">
                Before:
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-normal leading-relaxed">
                Goura repeatedly turned to smoking during stressful or emotionally difficult situations, despite being aware that the behaviour was affecting his health.
              </p>
            </div>

            {/* Method */}
            <div className="p-4 sm:p-4.5 rounded-xl bg-blue-50/60 border border-blue-200">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-800 block mb-1">
                Method:
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-normal leading-relaxed">
                Instead of simply telling him to stop smoking, we explored the situations and emotional triggers that preceded the behaviour. We identified the role smoking was playing as a coping mechanism and worked on alternative responses to those triggers.
              </p>
            </div>

            {/* After */}
            <div className="p-4 sm:p-4.5 rounded-xl bg-emerald-50/60 border border-emerald-200">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 block mb-1">
                After:
              </span>
              <p className="text-xs sm:text-sm text-slate-700 font-normal leading-relaxed">
                Goura became more aware of the connection between stress and his smoking behaviour and started developing healthier ways of responding to stressful situations instead of automatically relying on smoking.
              </p>
            </div>
          </div>
        </motion.div>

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
