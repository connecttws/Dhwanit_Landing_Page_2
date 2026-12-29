"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CalendarCheck, MessageSquareQuote } from "lucide-react";

interface TestimonialSectionProps {
  onOpenBooking: () => void;
}

const testimonials = [
  {
    src: "/WhatsApp%20Image%202026-12-21%20at%2012.25.10.jpeg",
    alt: "Client testimonial from Sushila Jain on working with Dhwanit Garg",
    client: "Sushila Jain",
    subtitle: "Holistic Health & Lifestyle Journey",
  },
  {
    src: "/WhatsApp%20Image%202026-12-21%20at%2012.25.11.jpeg",
    alt: "Client testimonial from Srishti Safaya on Dhwanit Garg's 4-month Holistic Program",
    client: "Srishti Safaya",
    subtitle: "4-Month Holistic Program",
  },
  {
    src: "/WhatsApp%20Image%202026-12-28%20at%2011.53.25.jpeg",
    alt: "Client testimonial from Nisha on guided yoga and posture coaching",
    client: "Nisha",
    subtitle: "Guided Yoga & Posture Coaching",
  },
];

export default function TestimonialSection({ onOpenBooking }: TestimonialSectionProps) {
  return (
    <section id="testimonials" className="py-12 sm:py-16 bg-[#f8fafc] border-t border-slate-200 overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2.5">
            <MessageSquareQuote className="w-3.5 h-3.5 text-blue-600" />
            <span>Real Client Experiences</span>
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            What Clients Say About Working With Dhwanit
          </h2>
          <div className="h-1 w-14 bg-blue-600 rounded-full mx-auto mt-3 mb-3"></div>
          <p className="text-sm sm:text-base text-slate-600">
            Unfiltered feedback straight from clients who built consistent, practical habits without extreme restrictions.
          </p>
        </div>

        {/* Uniform 3-Column Testimonial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-[960px] mx-auto">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              className="w-full max-w-[300px] mx-auto bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-xl transition-shadow overflow-hidden flex flex-col"
            >
              {/* Top Client Label */}
              <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/80 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 leading-snug truncate">
                    {item.client}
                  </h3>
                  <p className="text-[11px] text-blue-700 font-medium truncate">
                    {item.subtitle}
                  </p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0">
                  Verified
                </span>
              </div>

              {/* Fixed Uniform Frame */}
              <div className="p-2.5 bg-[#0b141a]">
                <div className="relative w-full h-[420px] sm:h-[440px] rounded-xl overflow-hidden bg-[#0b141a]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-contain"
                    sizes="300px"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 text-center flex flex-col items-center justify-center gap-2.5">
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
