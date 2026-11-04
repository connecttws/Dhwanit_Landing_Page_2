"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { 
  CheckCircle2, 
  ArrowLeft, 
  CalendarCheck, 
  MessageCircle, 
  ShieldCheck, 
  Clock, 
  Activity 
} from "lucide-react";
import Link from "next/link";
import Footer from "@/components/Footer";

function ThankYouContent() {
  const searchParams = useSearchParams();
  const [userName, setUserName] = useState<string>("Professional");

  useEffect(() => {
    const nameParam = searchParams.get("name");
    if (nameParam) {
      setUserName(nameParam);
    } else {
      try {
        const saved = sessionStorage.getItem("dhwanit_consultation");
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.name) setUserName(parsed.name);
        }
      } catch (_) {}
    }
  }, [searchParams]);

  return (
    <div className="flex-grow relative overflow-hidden py-16 sm:py-24 flex items-center justify-center">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e120_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e120_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-gradient-to-b from-blue-100/60 to-transparent opacity-80 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-amber-100/30 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-200 text-center"
        >
          {/* Animated Success Check */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 220 }}
            className="w-20 h-20 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner"
          >
            <CheckCircle2 className="w-10 h-10" />
          </motion.div>

          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            Consultation Reserved
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
            Thank You, {userName}!
          </h1>

          <p className="text-base sm:text-lg text-blue-700 font-semibold mb-2">
            Your complimentary health consultation request has been received.
          </p>

          <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
            Dhwanit Garg or our executive coordination team will reach out via WhatsApp/Phone shortly with your confirmed time slot and calendar link.
          </p>

          {/* Next Steps Box */}
          <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 text-left mb-8 border border-slate-200">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2 mb-4">
              <CalendarCheck className="w-5 h-5 text-blue-600" />
              What to Expect During Your 1:1 Call:
            </h2>

            <ul className="space-y-3 mb-6 text-sm sm:text-base text-slate-700">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Schedule &amp; Cortisol Decode:</strong> We review your typical workweek, meal timings, and stress triggers.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Habit Root Cause Analysis:</strong> Identifying why previous gyms, diets, or attempts broke down.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <span><strong>Your Custom 16-Week Blueprint:</strong> Clear next steps on how H.E.A.L. can fit smoothly into your routine.</span>
              </li>
            </ul>

            <div className="p-4 rounded-xl bg-blue-100/60 border border-blue-200/80 text-xs sm:text-sm text-blue-900 font-medium">
              💡 <strong>Quick Tip:</strong> If you have recent blood reports or body measurements handy, keep them nearby. They help Dhwanit give you much deeper actionable clarity.
            </div>
          </div>

          {/* WhatsApp Direct Action */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="https://wa.me/919999999999?text=Hi%20Dhwanit,%20I%20just%20submitted%20my%20complimentary%20consultation%20request%20on%20your%20website"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-7 py-3.5 text-sm sm:text-base font-bold shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Confirm Instantly on WhatsApp</span>
            </a>

            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 px-6 py-3.5 text-sm sm:text-base font-semibold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <main className="min-h-[100dvh] flex flex-col bg-[#f8fafc] justify-between">
      <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading...</div>}>
        <ThankYouContent />
      </Suspense>
      <Footer />
    </main>
  );
}
