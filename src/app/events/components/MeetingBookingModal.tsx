"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Clock,
  CheckCircle2,
  Send,
  MessageSquare,
  Building2,
  User,
  Mail,
  Phone,
  Sparkles,
  AlertCircle,
} from "lucide-react";

// ✅ Cloudflare Turnstile — SSR disabled (required)
const Turnstile = dynamic(() => import("react-turnstile"), { ssr: false });

interface MeetingBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDate?: string;
}

// Helper for safe JSON response parsing
async function safeJson(res: Response): Promise<any> {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    console.error("Non-JSON response from API:", text.slice(0, 200));
    return { error: "Unexpected server response. Please try again." };
  }
}

export default function MeetingBookingModal({
  isOpen,
  onClose,
  defaultDate = "2026-12-04",
}: MeetingBookingModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    date: defaultDate,
    timeSlot: "11:00 AM - 12:00 PM",
    interest: "Full FIDAS Mill Automation",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // ✅ Cloudflare Turnstile token
  const [cfToken, setCfToken] = useState<string | null>(null);

  const timeSlots = [
    "10:30 AM - 11:30 AM",
    "11:30 AM - 12:30 PM",
    "02:00 PM - 03:00 PM",
    "03:30 PM - 04:30 PM",
    "04:30 PM - 05:30 PM",
  ];

  const dates = [
    { value: "2026-12-04", label: "Dec 4, 2026 (Day 1 - Inauguration)" },
    { value: "2026-12-05", label: "Dec 5, 2026 (Day 2)" },
    { value: "2026-12-06", label: "Dec 6, 2026 (Day 3)" },
    { value: "2026-12-07", label: "Dec 7, 2026 (Day 4)" },
    { value: "2026-12-08", label: "Dec 8, 2026 (Day 5)" },
    { value: "2026-12-09", label: "Dec 9, 2026 (Day 6 - Final Day)" },
  ];

  const interestOptions = [
    "Full FIDAS Mill Automation",
    "Fabric Inspection Software & ASTM 4-Point",
    "Hardware (Pick Counter, Length & Width Sensors)",
    "Defect Stickering & Labelling Machines",
    "SAP / ERP Integration & Roll Traceability",
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWhatsAppBooking = () => {
    const text = encodeURIComponent(
      `Hello Ventura / FIDAS Team,\n\nI would like to reserve a VIP Booth Meeting at ITME India 2026.\n\n• Name: ${formData.name || "Attendee"}\n• Company: ${formData.company || "Textile Mill"}\n• Email: ${formData.email || "Not specified"}\n• Phone: ${formData.phone || "Not specified"}\n• Preferred Date: ${formData.date}\n• Time Slot: ${formData.timeSlot}\n• Topic: ${formData.interest}\n\nPlease confirm our booth slot.`
    );
    window.open(`https://wa.me/919962936356?text=${text}`, "_blank");
  };

  const handleModalClose = () => {
    setSubmitError(null);
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Bot verification check
    if (!cfToken) {
      setSubmitError("Please complete the Cloudflare bot verification.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        firstName: formData.name,
        workEmail: formData.email,
        phoneNumber: formData.phone,
        companyName: formData.company,
        jobTitle: "ITME 2026 VIP Attendee",
        message: `ITME 2026 Booth Meeting Request:\nPreferred Date: ${formData.date}\nTime Slot: ${formData.timeSlot}\nInterest: ${formData.interest}\nAdditional Notes: ${formData.message}`,
        interests: ["ITME 2026 Meeting", formData.interest],
        cfToken: cfToken,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await safeJson(response);

      if (response.ok) {
        setIsSuccess(true);
        setCfToken(null);
        setSubmitError(null);
      } else {
        console.error("API Error:", result);
        setSubmitError(result?.error || "Failed to submit booking. Please try again.");
      }
    } catch (error: any) {
      console.error("Submission error:", error);
      setSubmitError(error?.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-8"
        >
          {/* Header Graphic */}
          <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-teal-600 p-6 sm:p-8 text-white relative">
            <button
              onClick={handleModalClose}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm mb-3">
              <Sparkles className="w-3.5 h-3.5 text-teal-300" />
              VIP Booth Reservation • ITME India 2026
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Book a 1-on-1 Meeting with FIDAS
            </h3>
            <p className="text-blue-100 text-sm sm:text-base mt-2 max-w-lg">
              Reserve your dedicated consultation slot with our textile automation specialists at IEML Greater Noida.
            </p>
          </div>

          {/* Body Content */}
          <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-gray-900">
                  Meeting Request Confirmed!
                </h4>
                <p className="text-gray-600 mt-2 max-w-md mx-auto text-sm sm:text-base">
                  Thank you, <strong>{formData.name || "visitor"}</strong>. Our team has received your request for{" "}
                  <strong>{formData.date} ({formData.timeSlot})</strong>. We will send full booth coordinates and a calendar invite to <strong>{formData.email}</strong>.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleWhatsAppBooking}
                    className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-full flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Save Instant Slot on WhatsApp
                  </button>
                  <button
                    onClick={handleModalClose}
                    className="w-full sm:w-auto px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-full transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot */}
                <input
                  type="text"
                  name="_gotcha"
                  style={{ display: "none" }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Rajesh Kumar"
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Company Name *
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        name="company"
                        required
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="e.g. Vardhman Textiles"
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Work Email *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="rajesh@company.com"
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+91 98765 43210"
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Preferred Date
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <select
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                      >
                        {dates.map((d) => (
                          <option key={d.value} value={d.value}>
                            {d.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                      Preferred Time Slot
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
                      <select
                        name="timeSlot"
                        value={formData.timeSlot}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                      >
                        {timeSlots.map((ts) => (
                          <option key={ts} value={ts}>
                            {ts}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                    Primary Area of Interest
                  </label>
                  <select
                    name="interest"
                    value={formData.interest}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white outline-none transition-all"
                  >
                    {interestOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* ✅ Cloudflare Turnstile Bot Verification */}
                <div className="pt-2">
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-2">
                    Security Verification <span className="text-red-500">*</span>
                  </label>
                  <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-200 inline-block w-full overflow-hidden">
                    <Turnstile
                      sitekey={process.env.NEXT_PUBLIC_CF_SITE_KEY!}
                      onVerify={(token) => {
                        setCfToken(token);
                        setSubmitError(null);
                      }}
                    />
                  </div>
                </div>

                {/* Error Banner */}
                {submitError && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs sm:text-sm">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:flex-1 py-3 px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition-all hover:scale-[1.02] disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? "Confirming Slot..." : "Confirm  Booth Reservation"}
                    </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppBooking}
                    className="w-full sm:w-auto py-3 px-5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-medium rounded-xl flex items-center justify-center gap-2 border border-emerald-200 transition-all"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    Quick WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
