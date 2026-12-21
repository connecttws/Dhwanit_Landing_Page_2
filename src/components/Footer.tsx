import { Activity } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-10 sm:py-14 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 pb-6 border-b border-slate-800/80">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md">
              <Activity className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <span className="font-heading font-bold text-base text-white block">
                Dhwanit Garg
              </span>
              <span className="text-[10px] text-blue-400 font-semibold uppercase tracking-wider">
                The Fitness Motivation Spot · H.E.A.L. System™
              </span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-5 text-xs sm:text-sm font-medium text-slate-300">
            <a href="#daily-reality" className="hover:text-white transition-colors">The Reality</a>
            <a href="#stress-loop" className="hover:text-white transition-colors">The Stress Loop</a>
            <a href="#heal-system" className="hover:text-white transition-colors">H.E.A.L. System</a>
            <a href="#curriculum" className="hover:text-white transition-colors">16-Week Program</a>
            <a href="#case-study" className="hover:text-white transition-colors">Case Study</a>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <a href="#coach" className="hover:text-white transition-colors">About Dhwanit</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="py-5 text-[11px] sm:text-xs text-slate-400 leading-relaxed text-center sm:text-left max-w-4xl">
          <p>
            <strong>Disclaimer:</strong> The H.E.A.L. Holistic Transformation System™ is a structured lifestyle and health coaching program designed for busy professionals. Coaching does not constitute medical advice, diagnosis, or clinical psychiatric treatment. If you have chronic medical conditions or severe chemical dependencies, we recommend collaborating with a licensed healthcare professional alongside coaching.
          </p>
        </div>

        {/* Bottom copyright */}
        <div className="pt-4 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Dhwanit Garg · The Fitness Motivation Spot. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
