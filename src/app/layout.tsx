import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhwanit Garg | The H.E.A.L. Holistic Transformation System",
  description:
    "Personalised health habits, stress management, nutrition and lifestyle coaching designed around the demanding schedules of advocates, corporate lawyers, consultants, managers and entrepreneurs.",
  keywords: [
    "Dhwanit Garg",
    "H.E.A.L. System",
    "Holistic Health Optimization",
    "Executive Health Coaching",
    "Stress Management for Lawyers",
    "Corporate Wellness",
    "Sustainable Health Habits",
  ],
  openGraph: {
    title: "Dhwanit Garg | The H.E.A.L. Holistic Transformation System",
    description:
      "Break the stress-habit-health loop. Sustainable health coaching built for busy professionals.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-[100dvh] flex flex-col font-sans bg-[#f8fafc] text-[#0f172a] overflow-x-hidden selection:bg-blue-600 selection:text-white">
        {children}
        <Script
          src="/crm-lead-tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
