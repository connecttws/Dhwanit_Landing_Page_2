"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DailyRealitySection from "@/components/DailyRealitySection";
import WhyAttemptsFailSection from "@/components/WhyAttemptsFailSection";
import LoopSection from "@/components/LoopSection";
import HealSystemSection from "@/components/HealSystemSection";
import TargetAudienceSection from "@/components/TargetAudienceSection";
import Curriculum16WeeksSection from "@/components/Curriculum16WeeksSection";
import CaseStudySection from "@/components/CaseStudySection";
import TestimonialSection from "@/components/TestimonialSection";
import LifeChangesSection from "@/components/LifeChangesSection";
import CoachSection from "@/components/CoachSection";
import FaqSection from "@/components/FaqSection";
import FinalCtaSection from "@/components/FinalCtaSection";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

export default function Home() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleOpenBooking = () => {
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
  };

  return (
    <main className="min-h-[100dvh] overflow-x-hidden bg-[#f8fafc]">
      <Navbar onOpenBooking={handleOpenBooking} />
      <HeroSection onOpenBooking={handleOpenBooking} />
      <DailyRealitySection />
      <WhyAttemptsFailSection onOpenBooking={handleOpenBooking} />
      <LoopSection />
      {/* Placed immediately after Stress-Habit-Health Loop as recommended */}
      <HealSystemSection onOpenBooking={handleOpenBooking} />
      <TargetAudienceSection />
      <Curriculum16WeeksSection onOpenBooking={handleOpenBooking} />
      <CaseStudySection onOpenBooking={handleOpenBooking} />
      <TestimonialSection onOpenBooking={handleOpenBooking} />
      <LifeChangesSection />
      <CoachSection onOpenBooking={handleOpenBooking} />
      <FaqSection onOpenBooking={handleOpenBooking} />
      <FinalCtaSection onOpenBooking={handleOpenBooking} />
      <Footer />

      {/* Global Consultation Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseBooking}
      />
    </main>
  );
}
