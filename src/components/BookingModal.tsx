"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarCheck, ShieldCheck, Clock, CheckCircle2, MessageCircle } from "lucide-react";

declare global {
  interface Window {
    TWSLeadTracker?: {
      getContext?: () => {
        leadId?: string | null;
        name?: string | null;
        email?: string | null;
        phone?: string | null;
      } | null;
      buildContextUrl?: (targetUrl: string, overrideCtx?: unknown) => string;
      propagateContext?: () => void;
    };
  }
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const router = useRouter();

  // Active Previous Full Form State (restored)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    gender: "",
    profession: "Corporate Lawyer / Advocate",
    challenge: "Chronic stress & irregular routine",
    preferredTime: "Evening (6:00 PM - 9:00 PM)",
  });

  /* NEW 3-FIELD FORM STATE FOR FUTURE TWS FORM SYSTEM FLOW (commented out):
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  */

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const getStoredLeadId = (): string | null => {
    try {
      const ctxLeadId = window.TWSLeadTracker?.getContext?.()?.leadId;
      if (ctxLeadId) return String(ctxLeadId);
    } catch (_) {}

    try {
      const raw = sessionStorage.getItem("tws_crm_lead_context");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.leadId) return String(parsed.leadId);
      }
    } catch (_) {}

    return null;
  };

  // Active Previous Full Form Submit Handler -> sends to Google Sheets + CRM -> redirects to /thank-you
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.city.trim() ||
      !formData.gender.trim()
    ) {
      setError("Please fill in all mandatory fields.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    let leadId: string | null = null;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Failed to submit form. Please try again.");
        setIsSubmitting(false);
        return;
      }

      if (data?.leadId) {
        leadId = String(data.leadId);
      }
    } catch (_) {
      setError("Network error while submitting. Please try again.");
      setIsSubmitting(false);
      return;
    }

    if (!leadId) {
      leadId = getStoredLeadId();
    }

    // Store in sessionStorage for Thank You page
    try {
      sessionStorage.setItem(
        "dhwanit_consultation",
        JSON.stringify({ ...formData, leadId })
      );
    } catch (_) {}

    // Brief pause to ensure CRM lead tracker finishes harvesting submit event
    setTimeout(() => {
      const finalLeadId = leadId || getStoredLeadId();
      if (finalLeadId && finalLeadId !== leadId) {
        try {
          sessionStorage.setItem(
            "dhwanit_consultation",
            JSON.stringify({ ...formData, leadId: finalLeadId })
          );
        } catch (_) {}
      }

      setIsSubmitting(false);
      onClose();
      const params = new URLSearchParams();
      if (finalLeadId) {
        params.set("lead_id", finalLeadId);
      }
      params.set("name", formData.name.trim());
      params.set("email", formData.email.trim());
      params.set("phone", formData.phone.trim());
      params.set("city", formData.city.trim());
      params.set("gender", formData.gender.trim());
      params.set("profession", formData.profession);
      router.push(`/thank-you?${params.toString()}`);
    }, 450);
  };

  /* NEW 3-FIELD FORM SUBMIT HANDLER -> /application (commented out for future Form System use):
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setError("Please fill in all mandatory fields.");
      return;
    }

    setIsSubmitting(true);
    setError("");

    let leadId: string | null = null;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Failed to submit form. Please try again.");
        setIsSubmitting(false);
        return;
      }

      if (data?.leadId) {
        leadId = String(data.leadId);
      }
    } catch (_) {
      setError("Network error while submitting. Please try again.");
      setIsSubmitting(false);
      return;
    }

    if (!leadId) {
      leadId = getStoredLeadId();
    }

    try {
      sessionStorage.setItem(
        "dhwanit_consultation",
        JSON.stringify({ ...formData, leadId })
      );
    } catch (_) {}

    setTimeout(() => {
      const finalLeadId = leadId || getStoredLeadId();
      if (finalLeadId && finalLeadId !== leadId) {
        try {
          sessionStorage.setItem(
            "dhwanit_consultation",
            JSON.stringify({ ...formData, leadId: finalLeadId })
          );
        } catch (_) {}
      }

      setIsSubmitting(false);
      onClose();
      const params = new URLSearchParams();
      if (finalLeadId) {
        params.set("lead_id", finalLeadId);
      }
      params.set("name", formData.name.trim());
      params.set("email", formData.email.trim());
      params.set("phone", formData.phone.trim());
      router.push(`/application?${params.toString()}`);
    }, 450);
  };
  */

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-lg bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 my-3 sm:my-8 max-h-[94vh] flex flex-col"
          >
            {/* Header Gradient Strip */}
            <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 p-5 sm:p-6 text-white relative shrink-0">
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="absolute top-4 right-4 sm:top-5 sm:right-5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white transition-colors"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold text-blue-50 mb-1.5">
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>Complimentary 1:1 Health Consultation</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                Book With Dhwanit Garg
              </h3>
              <p className="text-blue-100 text-xs sm:text-sm mt-1 leading-relaxed">
                Understand your challenges, explore your options, and discover your next steps. Zero obligation to join.
              </p>
            </div>

            {/* Active Previous Full Form */}
            <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3 sm:space-y-3.5 overflow-y-auto">
              {error && (
                <div className="p-2.5 text-xs bg-red-50 border border-red-200 text-red-600 rounded-xl">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Adv. Rohit Verma"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Work Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    WhatsApp Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    placeholder="e.g. Delhi, Mumbai"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Gender <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                  >
                    <option value="" disabled>Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Non-binary / Other">Non-binary / Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Profession
                  </label>
                  <select
                    name="profession"
                    value={formData.profession}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                  >
                    <option value="Corporate Lawyer / Advocate">Advocate / Lawyer</option>
                    <option value="Management Consultant">Management Consultant</option>
                    <option value="Senior Manager / Director">Senior Corporate Manager</option>
                    <option value="Founder / Entrepreneur">Founder / Entrepreneur</option>
                    <option value="Other Demanding Career">Other Busy Professional</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                  >
                    <option value="Morning (8:00 AM - 11:00 AM)">Morning (8 AM - 11 AM)</option>
                    <option value="Afternoon (1:00 PM - 4:00 PM)">Afternoon (1 PM - 4 PM)</option>
                    <option value="Evening (6:00 PM - 9:00 PM)">Evening (6 PM - 9 PM)</option>
                    <option value="Weekend Slot">Weekend Flexible</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Primary Health Challenge
                </label>
                <select
                  name="challenge"
                  value={formData.challenge}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                >
                  <option value="Chronic stress & irregular routine">Work stress, irregular routine & poor sleep</option>
                  <option value="Stress-driven snacking or smoking">Stress-related eating, cravings, or smoking</option>
                  <option value="Repeated restarts on diets">Tried diets before, cannot stay consistent</option>
                  <option value="Weight gain & worsening blood reports">Weight gain & worsening health markers</option>
                  <option value="Low daytime energy & burnout">Midday exhaustion & burnout</option>
                </select>
              </div>

              {/* Guarantees / Trust */}
              <div className="pt-1 flex items-center justify-between text-[11px] sm:text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  100% Confidential
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  30–45 Mins Call
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  Zero Pressure
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-1.5 py-3 sm:py-3.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base shadow-md shadow-blue-600/30 hover:shadow-blue-600/40 transition-all hover:-translate-y-0.5 disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Reserving Your Call...</span>
                ) : (
                  <>
                    <CalendarCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Confirm Free Consultation</span>
                  </>
                )}
              </button>

              <div className="text-center pt-0.5">
                <a
                  href="https://wa.me/919999999999?text=Hi%20Dhwanit,%20I%20would%20like%20to%20book%20my%20complimentary%20health%20consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-emerald-600 font-medium transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Prefer WhatsApp instead? Click to chat directly</span>
                </a>
              </div>
            </form>

            {/*
            NEW 3-FIELD FORM FOR FUTURE FORM SYSTEM FLOW (commented out — swap with active <form> above if needed):
            <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3.5 sm:space-y-4 overflow-y-auto">
              {error && (
                <div className="p-2.5 text-xs bg-red-50 border border-red-200 text-red-600 rounded-xl">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  WhatsApp Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-sm sm:text-base bg-slate-50/50"
                />
              </div>

              <div className="pt-1 flex items-center justify-between text-[11px] sm:text-xs text-slate-500 font-medium">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  100% Confidential
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  30–45 Mins Call
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                  Zero Pressure
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-1.5 py-3 sm:py-3.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm sm:text-base shadow-md shadow-blue-600/30 hover:shadow-blue-600/40 transition-all hover:-translate-y-0.5 disabled:opacity-70 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Reserving Your Call...</span>
                ) : (
                  <>
                    <CalendarCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Confirm Free Consultation</span>
                  </>
                )}
              </button>

              <div className="text-center pt-0.5">
                <a
                  href="https://wa.me/919999999999?text=Hi%20Dhwanit,%20I%20would%20like%20to%20book%20my%20complimentary%20health%20consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-emerald-600 font-medium transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Prefer WhatsApp instead? Click to chat directly</span>
                </a>
              </div>
            </form>
            */}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
