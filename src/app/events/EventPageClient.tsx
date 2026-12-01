"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  ArrowRight,
  CheckCircle,
  Trophy,
  ExternalLink,
  Phone,
  MessageSquare,
  Cpu,
  Layers,
  Gauge,
  ShieldCheck,
  Zap,
  TrendingUp,
  BarChart3,
  Award,
  Navigation,
  Users,
} from "lucide-react";
import CountdownTimer from "./components/CountdownTimer";
import MeetingBookingModal from "./components/MeetingBookingModal";

export default function EventPageClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Generate Google Calendar Link for Dec 4-9, 2026
  const getGoogleCalendarUrl = () => {
    const title = encodeURIComponent("FIDAS at ITME India 2026 (12th Edition)");
    const details = encodeURIComponent(
      "Visit FIDAS by Ventura at the 12th India International Textile Machinery Exhibition (ITME India 2026). Discover AI-powered fabric inspection, automated grading, and smart IoT textile sensors.\n\nWebsite: https://fidas.in\nContact: +91 99629 36356"
    );
    const location = encodeURIComponent(
      "India Expo Centre & Mart (IEML), Greater Noida, National Capital Region, India"
    );
    // 2026-12-04 10:00 to 2026-12-09 18:00 IST (UTC+5:30 -> 20261204T043000Z/20261209T123000Z)
    const dates = "20261204T043000Z/20261209T123000Z";
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  };

  const solutions = [
    {
      id: "digital",
      title: "Digital Solutions",
      subtitle: "Inspection & Management Software",
      image: "/images/fidas-digital-solutions.jpeg",
      points: [
        "FIDAS integrates smart digital solutions into textile manufacturing.",
        "Enabling real-time machine monitoring and data-driven decision-making.",
        "It enhances production efficiency, reduces material waste, and ensures consistent fabric quality through intelligent automation.",
        "Customizable customer quality audit reports",
      ],
      tag: "Software",
      link: "/products/software",
    },
    {
      id: "inspection",
      title: "Fabric Inspection",
      subtitle: "From inspection to dispatch with proof",
      image: "/images/solutions/FIDAS_apparel_fabric_inspection_solution.jpg",
      points: [
        "Tap defects, no writing — Inspector taps the defect on touch screen. No registers.",
        "Auto-grading — FIDAS calculates 4-Point and grades the roll Fresh / FRC / Waste instantly.",
        "Auto barcode label — Every roll gets grade, meters, weight and defect list on one label.",
        "Live reports — Shift, machine, lot and buyer-wise reports in seconds.",
      ],
      tag: "Automation Station",
      link: "/products/hardware",
    },
    {
      id: "measurement",
      title: "Fabric Measurement",
      subtitle: "Smart Industrial IoT Hardware",
      image: "/images/solutions/FIDAS_realtime_width_measurement_software.png",
      points: [
        "Real-time non-contact optical width measurement",
        "High-accuracy digital pick counter & length counter",
        "Automated GSM capturing & weight calculation",
        "Live instant tolerance alarms and roll cutting triggers",
      ],
      tag: "IoT Hardware",
      link: "/products/hardware/width-measurement-system",
    },
    // {
    //   "id": "label-applicator",
    //   "title": "Real-Time Label Applicator",
    //   "subtitle": "Smart Industrial IoT Hardware",
    //   "image": "/images/solutions/FIDAS_realtime_label_applicator.png",
    //   "points": [
    //     "Automatically applies labels along fabric edges when major or cuttable defects are detected",
    //     "Integrates seamlessly with FIDAS software to identify and mark defective areas",
    //     "Improves operator efficiency and simplifies defect identification",
    //     "Easy to install, operate, and integrate into existing production lines"
    //   ],
    //   "tag": "IoT Hardware",
    //   "link": "/products/hardware/real-time-label-applicator"
    // }
  ];

  const hardwareProducts = [
    {
      id: "ai-camera-print-inspection",
      title: "AI Camera Print Inspection",
      subtitle: "Real-Time Print Defect Detection",
      image: "/images/events/hardware/ai-camera-print-inspection.jpg",
      imageFit: "cover" as const,
      tag: "AI Vision",
      points: [
        "Real-time defect identification alerts the printing team immediately",
        "Stops recurring defects from continuing across production runs",
        "Identifies defects as small as 0.5 mm with high accuracy",
        "Detects registration errors, smudges, misprints & spot print defects",
      ],
    },
    {
      id: "digital-pick-counter",
      title: "Digital Pick Counter",
      subtitle: "Pocket-Sized EPI / PPI / Course / Wales Counter",
      image: "/images/events/hardware/digital-pick-counter.jpg",
      imageFit: "contain" as const,
      tag: "Handheld IoT",
      points: [
        "Compact, pocket-sized EPI, PPI, Course & Wales counter",
        "Built-in battery engineered for convenient shop-floor operation",
        "Bluetooth connectivity for easy data transfer to mobile phone or PC",
        "Scheduled for commercial launch in early 2027",
      ],
    },
    {
      id: "length-measurement-counter",
      title: "Length Measurement Counter",
      subtitle: "Industrial TFT Touchscreen Meter Counter",
      image: "/images/events/hardware/length-measurement-counter.jpg",
      imageFit: "contain" as const,
      tag: "Precision Counter",
      points: [
        "Reliable operation from -5°C to 60°C with power-failure data retention",
        "TFT touchscreen with software length calibration & wired/push-button reset",
        "Counts up to 9,999 meters with a durable rubberised wheel",
        "Includes RS-232 PC connectivity and a 1-year warranty",
      ],
    },
    {
      id: "camera-fabric-width-measurement",
      title: "Camera Based Fabric Width Measurement",
      subtitle: "24/7 Automated Optical Width System",
      image: "/images/events/hardware/camera-width-measurement.jpg",
      imageFit: "cover" as const,
      tag: "Camera Vision",
      points: [
        "Retrofittable to any machine for continuous 24/7 operation",
        "Ensures ±3 mm width accuracy at 60 MPM (3 readings/meter)",
        "Integrates encoders, fabric sensors, auto-lighting & ERP API retrieval",
        "Delivers deviation alerts and batch-wise graphical reports",
      ],
    },
    {
      id: "sensor-fabric-width-measurement",
      title: "Sensor Based Fabric Width Measurement",
      subtitle: "Real-Time Non-Contact Edge Monitoring",
      image: "/images/events/hardware/sensor-width-measurement.jpg",
      imageFit: "cover" as const,
      tag: "IoT Sensor",
      points: [
        "High-accuracy non-contact sensors measure moving fabric width",
        "Operates seamlessly during fabric inspection and mapping",
        "Real-time monitoring feeds live width data directly to FIDAS",
        "Triggers alerts whenever fabric width falls below the required level",
      ],
    },
    {
      id: "real-time-label-applicator",
      title: "Real-Time Label Applicator",
      subtitle: "Automated Defect Edge Labeling System",
      image: "/images/events/hardware/real-time-label-applicator.jpg",
      imageFit: "contain" as const,
      tag: "Auto Labeling",
      points: [
        "Integrates with FIDAS software for automated defect marking",
        "Places labels along the fabric edge for major or cuttable defects",
        "Helps operators easily spot defective areas and boost efficiency",
        "Easy to install, operate, and integrate into existing production lines",
      ],
    },
  ];

  const otherProducts = [
    {
      id: "swipe",
      title: "Swipe",
      subtitle: "Process House WIP Monitoring & Tracking Solution",
      image: "/images/events/other-products/swipe.jpg",
      tag: "WIP Tracking",
      points: [
        "Monitors production start and end time on each process",
        "Tracks every roll, machine, and operator live in real time",
        "Complete visibility from greige to finished fabric",
        "Helps improve process house efficiency and production throughput",
      ],
    },
    {
      id: "tracks",
      title: "Tracks",
      subtitle: "Smart Warehouse Management Solution",
      image: "/images/events/other-products/tracks.jpg",
      tag: "Warehouse Management",
      points: [
        "Tracks fabric rolls from production to storage via QR/barcode scanning",
        "Eliminates manual entries and streamlines floor-to-rack handoffs",
        "Automatically assigns racks and suggests roll removal based on sales orders (SO)",
        "Provides real-time stock updates across your warehouse",
      ],
    },
  ];

  const whyFidasPoints = [
    {
      number: "01",
      title: "Reduce Manual Effort",
      stat: "80% Reduction",
      statLabel: "in manual entry time",
      description:
        "Eliminate paper defect logs and redundant entries. Operators tap to log defects with instant barcode printing and automated roll doffing.",
      icon: Zap,
    },
    {
      number: "02",
      title: "Digitalize Your Operations",
      stat: "100% Traceability",
      statLabel: "from yarn to finished roll",
      description:
        "Transform your factory floor with QR and barcode traceability across looms, inspection tables, sorting racks, and packing stations.",
      icon: Layers,
    },
    {
      number: "03",
      title: "Make Faster Data-Driven Decisions",
      stat: "Real-Time CAPA",
      statLabel: "actionable insights",
      description:
        "Instantly pinpoint defect clusters by loom, shift, and yarn lot. Implement preventive actions before non-conforming fabric multiplies.",
      icon: TrendingUp,
    },
    {
      number: "04",
      title: "Improve Measurement Accuracy",
      stat: "±0.1 mm Precision",
      statLabel: "sensor accuracy",
      description:
        "IoT-powered non-contact width measurement, digital pick counters, and GSM verification eliminate customer rejections and length disputes.",
      icon: Gauge,
    },
    {
      number: "05",
      title: "Monitor Performance in Real Time",
      stat: "Live Dashboards",
      statLabel: "executive & floor sync",
      description:
        "Gain instant visibility across all inspection lines from any desktop or mobile device, synchronized with your central SAP ERP in real time.",
      icon: BarChart3,
    },
  ];

  return (
    <div className="w-full bg-white text-gray-900 selection:bg-teal-500 selection:text-white">
      {/* =========================================================================
          SECTION 1: HERO & LIVE COUNTDOWN
      ========================================================================= */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950 text-white pt-28 sm:pt-36 pb-20 sm:pb-28">
        {/* Background Ambient Glows & Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, #38bdf8 1.5px, transparent 1.5px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-teal-500/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-indigo-600/20 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          {/* Edition & Venue Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-xs sm:text-sm font-medium text-teal-300 mb-6 shadow-inner"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-300"></span>
            </span>
            <span>12th India International Textile Machinery Exhibition</span>
            <span className="text-white/40">•</span>
            <span className="text-white font-semibold">Greater Noida</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-4"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-teal-200">
              ITME INDIA 2026
            </span>
          </motion.h1>

          {/* Subtitle & Dates */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-lg sm:text-2xl md:text-3xl font-semibold text-blue-200 mb-4 max-w-4xl mx-auto"
          >
            4th Dec – 9th Dec 2026 @ IEML Greater Noida, UP, India
          </motion.p>
          {/* <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed font-normal"
          >
            Join FIDAS by Ventura at India&apos;s premier textile exhibition. Experience the next generation of AI-driven fabric inspection, automated grading, and real-time mill automation live.
          </motion.p>
           */}

          {/* CTA Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            {/* Book A Meeting Primary Button */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-500 via-indigo-600 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white font-bold rounded-full text-base sm:text-lg shadow-xl shadow-blue-500/25 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 group"
            >
              <Calendar className="w-5 h-5 text-teal-200 group-hover:rotate-12 transition-transform" />
              <span>Book A Meeting</span>
              <ArrowRight className="w-5 h-5 text-white/80 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Add to Google Calendar Button */}
            <a
              href={getGoogleCalendarUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium rounded-full text-base sm:text-lg backdrop-blur-md transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-md"
            >
              <Clock className="w-5 h-5 text-teal-300" />
              <span>Add to Calendar</span>
              <ExternalLink className="w-4 h-4 text-white/60" />
            </a>
          </motion.div>

          {/* Live Countdown Clock */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mb-10"
          >
            <CountdownTimer
              targetDate="2026-12-04T09:00:00+05:30"
              countdownLabel="Event Countdown to Day 1"
              elapsedLabel="Event Started • Time Elapsed"
            />
          </motion.div>

          {/* Location Card Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="inline-flex flex-col sm:flex-row items-center gap-3 px-5 py-3 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-md max-w-2xl mx-auto shadow-lg"
          >
            <div className="flex items-center gap-2 text-teal-300">
              <MapPin className="w-5 h-5 flex-shrink-0 animate-bounce" />
              <span className="font-semibold text-sm sm:text-base text-white">Venue:</span>
            </div>
            <span className="text-xs sm:text-sm text-slate-200 text-center sm:text-left">
              India Expo Centre & Mart (IEML), Greater Noida, National Capital Region, India
            </span>
            <a
              href="https://maps.google.com/?q=India+Expo+Centre+%26+Mart+Greater+Noida"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-teal-300 hover:text-white underline underline-offset-4 flex items-center gap-1 flex-shrink-0 transition-colors"
            >
              Directions <Navigation className="w-3.5 h-3.5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: "PLAY & WIN" GAMIFIED BOOTH EXPERIENCE
      ========================================================================= */}
      <section className="relative -mt-10 max-w-6xl mx-auto px-4 sm:px-6 z-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 p-[2px] shadow-2xl"
        >
          <div className="rounded-[22px] bg-slate-900 p-6 sm:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            {/* Background shimmer */}
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center gap-5 z-10 text-center md:text-left">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-slate-950 flex-shrink-0 shadow-lg shadow-orange-500/30">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Exclusive Booth Challenge
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  Meet Us at the Event
                </h3>
                <p className="text-slate-300 text-sm mt-1 ">
                  We look forward to connecting with you! Visit us at Stalls H5K5 to explore our innovative solutions and meet our team.
                </p>
              </div>
            </div>

            {/* <div className="flex items-center gap-3 z-10 flex-shrink-0">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-6 py-3 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-slate-950 font-bold rounded-full text-sm sm:text-base shadow-lg transition-all hover:scale-105"
              >
                Claim VIP Pass &amp; Entry
              </button>
            </div> */}
          </div>
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION 3: ABOUT THE EVENT & ITME SOCIETY
      ========================================================================= */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-white via-blue-50/40 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xl p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: ITME Branding & Butterfly Motif */}
              <div className="lg:col-span-5 flex flex-col items-center text-center p-6 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl border border-indigo-100">
                {/* Stylized Butterfly / Flower SVG Emblem */}
                <div className="w-32 h-32 sm:w-40 sm:h-40 relative flex items-center justify-center mb-4">
                  {/* <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full drop-shadow-md"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    Stylized colorful butterfly wings reflecting ITME logo colors
                    <circle cx="100" cy="100" r="90" fill="#f8fafc" />
                    <path
                      d="M100 40C125 50 165 70 160 110C155 140 120 150 100 120C80 150 45 140 40 110C35 70 75 50 100 40Z"
                      fill="url(#itme-gradient)"
                      opacity="0.9"
                    />
                    <ellipse cx="80" cy="90" rx="35" ry="45" fill="#38bdf8" opacity="0.8" />
                    <ellipse cx="120" cy="90" rx="35" ry="45" fill="#818cf8" opacity="0.8" />
                    <circle cx="100" cy="110" r="18" fill="#fbbf24" />
                    <circle cx="100" cy="95" r="12" fill="#34d399" />
                    <ellipse cx="100" cy="95" rx="5" ry="25" fill="#1e293b" />
                    <defs>
                      <linearGradient id="itme-gradient" x1="40" y1="40" x2="160" y2="150">
                        <stop stopColor="#6366f1" />
                        <stop offset="0.5" stopColor="#06b6d4" />
                        <stop offset="1" stopColor="#f59e0b" />
                      </linearGradient>
                    </defs>
                  </svg> */}
                  <Image src="/images/ITME-logo.png" alt="ITME-Logo" fill />
                </div>
                <div className="font-extrabold text-xl text-gray-900 tracking-tight">
                  INDIA ITME SOCIETY
                </div>
                <div className="text-xs font-semibold text-indigo-600 uppercase tracking-widest mt-1">
                  इंडिया आईटीएमई • 12th Edition
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-100/70 text-indigo-800 text-xs font-medium">
                  <Award className="w-3.5 h-3.5" />
                  Non-Profit Global Pioneer Since 1980
                </div>
              </div>

              {/* Right Column: Narrative & Event Scope */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                  About the Event
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                  The Global Benchmark for Textile Machinery &amp; Automation
                </h2>
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
                  <strong>India ITME Society</strong> is a non-profit organisation promoting textile engineering, machinery, technology, and innovation through world-class exhibitions and industry events.
                </p>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  As the 12th edition of this international showcase, ITME India 2026 convenes over <strong>1,800 exhibitors</strong> from 45+ countries and more than <strong>150,000 textile professionals</strong>. Ventura is proud to showcase <strong>FIDAS</strong>, delivering real-time defect inspection and smart factory intelligence for spinning, weaving, processing, and garment manufacturers.
                </p>

                {/* Event Highlights Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <div className="text-xl sm:text-2xl font-black text-blue-600">1,800+</div>
                    <div className="text-xs text-gray-600 mt-0.5">Global Exhibitors</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <div className="text-xl sm:text-2xl font-black text-indigo-600">150,000+</div>
                    <div className="text-xs text-gray-600 mt-0.5">Industry Attendees</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl col-span-2 sm:col-span-1">
                    <div className="text-xl sm:text-2xl font-black text-teal-600">6 Days</div>
                    <div className="text-xs text-gray-600 mt-0.5">Live Machinery Demos</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: "OUR SOLUTIONS" INTERACTIVE EXHIBITION SHOWCASE
      ========================================================================= */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative Grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, #60a5fa 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5" />
              Live Demonstration at ITME 2026
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
              Our Solutions
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Experience hands-on demonstrations of the complete FIDAS ecosystem. From intelligent software algorithms to industrial IoT sensors, discover how we eliminate fabric wastage and deliver zero-defect quality.
            </p>
          </div>

          {/* 3 Showcase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutions.map((sol, index) => (
              <motion.div
                key={sol.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group rounded-3xl bg-slate-800/80 border border-slate-700/80 hover:border-teal-400/50 shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Image Container */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-950">
                  <Image
                    src={sol.image}
                    alt={sol.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-blue-600/90 text-white text-xs font-semibold backdrop-blur-md">
                      {sol.tag}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-teal-300 transition-colors">
                      {sol.title}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mt-1 mb-5">
                      {sol.subtitle}
                    </p>

                    <ul className="space-y-3 mb-6">
                      {sol.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <CheckCircle className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between">
                    <Link
                      href={sol.link}
                      className="text-sm font-semibold text-teal-300 hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      View Product Specs <ArrowRight className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
                    >
                      Demo at Booth
                    </button>
                  </div> */}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: "OUR HARDWARE PRODUCTS" SHOWCASE (LIGHT THEME)
      ========================================================================= */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-white via-blue-50/40 to-gray-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3">
              <Gauge className="w-3.5 h-3.5" />
              Precision Textile Hardware
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-gray-900 mb-4">
              Our Hardware Products
            </h2>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              Engineered to integrate seamlessly with FIDAS software, our industrial hardware brings automated vision, accurate measurement, and real-time defect marking to your production floor.
            </p>
          </div>

          {/* 6 Hardware Product Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hardwareProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-3xl bg-white border border-gray-200/90 hover:border-blue-400/70 shadow-lg hover:shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Image Container */}
                <div
                  className={`relative h-56 sm:h-64 w-full overflow-hidden ${product.imageFit === "contain"
                    ? "bg-white border-b border-gray-100"
                    : "bg-slate-100"
                    }`}
                >
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className={`${product.imageFit === "contain"
                      ? "object-contain p-4"
                      : "object-cover"
                      } group-hover:scale-105 transition-transform duration-500`}
                  />
                  {product.imageFit === "cover" && (
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-blue-600/90 text-white text-xs font-semibold backdrop-blur-md shadow-sm">
                      {product.tag}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-blue-600/80 font-semibold mt-1 mb-5">
                      {product.subtitle}
                    </p>

                    <ul className="space-y-3">
                      {product.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-600"
                        >
                          <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: "OTHER PRODUCTS" SHOWCASE (DARK THEME)
      ========================================================================= */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        {/* Decorative Grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at center, #60a5fa 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-3">
              <Layers className="w-3.5 h-3.5" />
              Extended Mill Operations Suite
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
              Other Products
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Extend digital traceability beyond inspection tables with live process-house WIP monitoring and automated QR/barcode warehouse roll management.
            </p>
          </div>

          {/* 2 Showcase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {otherProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group rounded-3xl bg-slate-800/80 border border-slate-700/80 hover:border-teal-400/50 shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Image Container */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-950">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-blue-600/90 text-white text-xs font-semibold backdrop-blur-md">
                      {product.tag}
                    </span>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-teal-300 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mt-1 mb-5">
                      {product.subtitle}
                    </p>

                    <ul className="space-y-3 mb-2">
                      {product.points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300"
                        >
                          <CheckCircle className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7: "WHY FIDAS" VALUE PROPOSITION MATRIX
      ========================================================================= */}
      <section className="py-20 sm:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Header Column */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-100/70 px-3 py-1 rounded-full mb-4">
                Proven Impact &amp; ROI
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight leading-tight mb-4">
                Why FIDAS
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-6">
                Manual fabric inspection is prone to operator fatigue, missed flaws, and slow reporting. FIDAS delivers end-to-end digital precision that transforms bottom-line profitability.
              </p>

              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl">
                <div className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-1">
                  Expected Return on Investment
                </div>
                <div className="text-3xl font-extrabold mb-2">Within 18 Months</div>
                <p className="text-xs text-blue-100 leading-relaxed mb-4">
                  Reduce fabric wastage by up to 20%, recover manual labor overheads, and improve first-quality yield.
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full py-2.5 px-4 bg-white text-blue-700 hover:bg-blue-50 font-bold rounded-xl text-xs uppercase tracking-wider transition-all"
                >
                  Request ROI Calculation
                </button>
              </div>
            </div>

            {/* Right Cards Column (5 Benefits from Sketch) */}
            <div className="lg:col-span-8 space-y-5">
              {whyFidasPoints.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="p-6 sm:p-7 rounded-2xl bg-white border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all group flex flex-col sm:flex-row items-start gap-5"
                  >
                    <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors shadow-sm">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono font-bold text-blue-600">
                            {item.number}
                          </span>
                          <h3 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {item.title}
                          </h3>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold self-start sm:self-auto">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{item.stat}</span>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8: BOTTOM CONCIERGE & MEETING RESERVATION BANNER
      ========================================================================= */}
      <section className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md p-8 sm:p-12 lg:p-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Text & Venue Info */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-400/10 border border-teal-400/20 text-teal-300 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Transform Your Fabric Inspection
                </div>

                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight">
                  Meet Us at the Event
                </h2>

                <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
                  12th India ITME 2026 • 4th December to 9th December 2026. Visit the Ventura / FIDAS booth at IEML Greater Noida and discover how digital fabric quality accelerates your business.
                </p>

                {/* Event Coordinates */}
                <div className="space-y-3 pt-2 text-sm text-slate-300">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-teal-400 flex-shrink-0" />
                    <span><strong>Dates:</strong> 4th Dec – 9th Dec 2026 (10:00 AM – 6:00 PM IST)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-teal-400 flex-shrink-0" />
                    <span><strong>Venue:</strong> India Expo Centre &amp; Mart (IEML), Greater Noida, UP, India</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-teal-400 flex-shrink-0" />
                    <span><strong>Contact the team:</strong> Mr. Regis Xavier / +91 99629 36356 / contact@fidas.in </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-teal-400 flex-shrink-0" />
                    <span><strong>Direct Hotline:</strong> 044 4282 6060 / hello@fidaslite.com</span>
                  </div>
                </div>

                {/* Quick Action Buttons */}
                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-8 py-3.5 bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white font-bold rounded-full text-base transition-all shadow-lg hover:scale-105 flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Booth Meeting
                  </button>

                  <a
                    href="https://wa.me/919962936356?text=Hi%20Ventura%20Team,%20I%20would%20like%20to%20connect%20regarding%20ITME%20India%202026."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full text-base transition-all flex items-center gap-2 shadow-md"
                  >
                    <MessageSquare className="w-4 h-4" />
                    WhatsApp Chat
                  </a>
                </div>
              </div>

              {/* Right Mini Card / Fast Pass */}
              <div className="lg:col-span-5 bg-gradient-to-br from-indigo-900/60 to-slate-900/80 p-8 rounded-2xl border border-indigo-500/20 shadow-2xl text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-teal-400/20 text-teal-300 flex items-center justify-center mb-4">
                  <Sparkles className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Pre-Book Your Demonstration
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 max-w-sm">
                  Skip exhibition queues! Lock in a dedicated 20-minute session with our principal automation architects and get hands-on trial access.
                </p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full py-3.5 bg-white text-slate-950 hover:bg-teal-50 font-bold rounded-xl text-sm transition-all hover:scale-105 shadow-md"
                >
                  Reserve Your Slot Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Booking Modal */}
      <MeetingBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultDate="2026-12-04"
      />
    </div>
  );
}
