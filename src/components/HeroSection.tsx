"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { CalendarCheck, Sparkles } from "lucide-react";

interface HeroSectionProps {
  onOpenBooking: () => void;
}

const WISTIA_MEDIA_ID = "dou4xm7yki";

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const playerContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = playerContainerRef.current;
    if (!container) return;

    // Load Wistia player scripts once into document.head
    if (!document.querySelector('script[src="https://fast.wistia.com/player.js"]')) {
      const playerScript = document.createElement("script");
      playerScript.src = "https://fast.wistia.com/player.js";
      playerScript.async = true;
      document.head.appendChild(playerScript);
    }

    const embedSrc = `https://fast.wistia.com/embed/${WISTIA_MEDIA_ID}.js`;
    if (!document.querySelector(`script[src="${embedSrc}"]`)) {
      const embedScript = document.createElement("script");
      embedScript.src = embedSrc;
      embedScript.async = true;
      embedScript.type = "module";
      document.head.appendChild(embedScript);
    }

    // Mount <wistia-player> only once on the client (avoids SSR hydration mismatch & StrictMode double-init)
    if (!container.querySelector("wistia-player")) {
      const playerEl = document.createElement("wistia-player");
      playerEl.setAttribute("media-id", WISTIA_MEDIA_ID);
      playerEl.setAttribute("aspect", "1.7777777777777777");
      playerEl.style.display = "block";
      playerEl.style.width = "100%";
      playerEl.style.height = "100%";
      container.appendChild(playerEl);
    }
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-slate-50 to-white pt-20 pb-12 sm:pt-28 sm:pb-16">
      {/* Subtle Background Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-gradient-to-b from-blue-200/40 via-indigo-100/30 to-transparent rounded-full blur-3xl opacity-70"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          {/* Main Headline - Exact from Copy */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 leading-[1.22] sm:leading-[1.18]">
              You&apos;ve built a successful career.{" "}
              <span className="block mt-1.5 sm:mt-2.5 bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 bg-clip-text text-transparent">
                But is the way you&apos;re coping with stress slowly taking control of your health?
              </span>
            </h1>
          </motion.div>

          {/* (VSL Video) Container */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="mt-6 sm:mt-10 w-full max-w-3xl mx-auto p-1 sm:p-1.5 bg-white rounded-2xl sm:rounded-3xl shadow-xl shadow-blue-900/10 border border-slate-200/80"
          >
            <div
              ref={playerContainerRef}
              className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950"
              style={{
                backgroundImage: `url('https://fast.wistia.com/embed/medias/${WISTIA_MEDIA_ID}/swatch')`,
                backgroundPosition: "center",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
              }}
            />
          </motion.div>

          {/* Target Audience Pill & Subtext - Exact Copy */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-6 sm:mt-8 max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-100/90 border border-blue-200 text-blue-900 text-xs sm:text-sm font-semibold mb-4 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>For advocates, consultants, managers and entrepreneurs · ages 28–50</span>
            </div>

            <p className="text-base sm:text-lg leading-relaxed text-slate-700 font-normal">
              You don&apos;t need another diet chart or temporary fitness routine. The <strong className="text-slate-900 font-semibold">H.E.A.L. system</strong> helps you build sustainable health habits through personalised nutrition, movement, stress management and lifestyle coaching designed around your demanding schedule.
            </p>
          </motion.div>

          {/* Primary CTA - Exact Copy */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-6 sm:mt-8 flex flex-col items-center justify-center gap-2.5"
          >
            <button
              onClick={onOpenBooking}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-blue-600 hover:bg-blue-700 px-6 sm:px-8 py-3.5 sm:py-4 text-base sm:text-lg font-bold text-white shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <CalendarCheck className="w-5 h-5 shrink-0" />
              <span>Book My Complimentary Health Consultation</span>
            </button>
            <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-lg text-center leading-relaxed">
              Understand your challenges, explore your options and discover your next steps. No obligation to join.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
