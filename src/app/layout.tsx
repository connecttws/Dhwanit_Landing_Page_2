import type { Metadata } from "next";
import Script from "next/script";
import MetaPixelTracker from "@/components/MetaPixelTracker";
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
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '2079103139442387');
            fbq('track', 'PageView');
          `}
        </Script>
      </head>
      <body className="min-h-[100dvh] flex flex-col font-sans bg-[#f8fafc] text-[#0f172a] overflow-x-hidden selection:bg-blue-600 selection:text-white">
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=2079103139442387&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
        <MetaPixelTracker />
        {children}
        {/* CRM Lead Tracker (commented out while updating CRM script/key):
        <Script
          src={process.env.NEXT_PUBLIC_CRM_SCRIPT_URL || "/crm-lead-tracker.js"}
          data-crm-key="bcl_pub_holistic-health-optimization-90d758-hq_new-testing-139005"
          data-api-url={
            process.env.NEXT_PUBLIC_CRM_API_URL ||
            "https://dev-tws-crm-system.vercel.app/api/public/leads"
          }
          strategy="afterInteractive"
        />
        */}
      </body>
    </html>
  );
}
