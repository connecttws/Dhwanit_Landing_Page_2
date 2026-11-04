"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FaqSectionProps {
  onOpenBooking: () => void;
}

const faqs = [
  {
    question: "Do I have to give up everything at once?",
    answer:
      "No. We don’t ask you to quit everything overnight. We start with the habits that matter most and change them step by step.",
  },
  {
    question: "I have no time at all. How will this work?",
    answer:
      "The plan is built around your schedule, not the other way around – including long workdays, travel and irregular meals.",
  },
  {
    question: "I’ve tried diets before. How is this different?",
    answer:
      "Diets focus only on food. H.E.A.L. looks at your stress, sleep, habits, movement and routine together, and adjusts with you when life gets busy.",
  },
  {
    question: "What happens in the free consultation? Is there any commitment?",
    answer:
      "It’s a conversation to understand your lifestyle and biggest challenges, and to discuss practical next steps. [It’s a discovery call, not the full 90-minute assessment.]",
  },
  {
    question: "Do you help with smoking or alcohol?",
    answer:
      "We help you understand and change the lifestyle patterns around these habits. If you have a dependence, we encourage working with a qualified medical professional alongside coaching.",
  },
  {
    question: "Will I get guaranteed results?",
    answer:
      "No honest coach can promise that. Results depend on your starting point and consistency, and we support you at every step.",
  },
];

export default function FaqSection({ onOpenBooking }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleOpen = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-12 sm:py-16 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Title - Exact Copy */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900">
            Questions You May Be Asking
          </h2>
          <div className="h-1 w-12 bg-blue-600 rounded-full mx-auto mt-3"></div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/90 bg-slate-50/60 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleOpen(index)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-bold text-slate-900 hover:text-blue-700 transition-colors cursor-pointer"
                >
                  <span className="pr-3">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-blue-600" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 font-normal">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
