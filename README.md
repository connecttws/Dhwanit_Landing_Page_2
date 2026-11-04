# Dhwanit Landing Page 2

A high-converting, responsive Next.js web application featuring the 16-Week H.E.A.L. System, case studies, interactive booking modal, and curriculum overview.

## 🚀 Features

- **Built with Modern Stack**: Next.js 16 (App Router), React 19, Tailwind CSS v4, and Framer Motion.
- **Conversion-Driven Sections**:
  - Hero Section with Video Showcase & Direct CTA
  - Daily Reality & The Problem Loop
  - Why Previous Attempts Fail
  - H.E.A.L. System Breakdown
  - 16-Week Curriculum Walkthrough
  - Case Studies & Transformations
  - Coach Profile & Philosophy
  - Consultation Booking Modal & Thank You Flow
  - Comprehensive FAQs & Sticky CTAs

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Animation**: [Framer Motion / Motion](https://motion.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📂 Project Structure

```text
├── public/                # Static assets, testimonials, and CRM tracking scripts
│   ├── Testi_Images/      # Transformation and case study imagery
│   └── crm-lead-tracker.js# Lead capture & analytics tracking
├── src/
│   ├── app/               # Next.js App Router pages (Home, Thank You flow)
│   │   ├── globals.css    # Global Tailwind CSS configurations
│   │   ├── layout.tsx     # Root layout with fonts & metadata
│   │   └── page.tsx       # Landing page structure
│   └── components/        # Modular UI and conversion components
│       ├── BookingModal.tsx
│       ├── Curriculum16WeeksSection.tsx
│       ├── HealSystemSection.tsx
│       └── HeroSection.tsx
```

## 🔗 Lead Tracking & Integrations

- **Client CRM Integration**: Pre-wired with `crm-lead-tracker.js` for automated lead capture on form submission and booking modal completions.

## 🏁 Getting Started

First, install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 📦 Production Build

```bash
npm run build
npm run start
```

