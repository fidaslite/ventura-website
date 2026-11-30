import React from "react";
import type { Metadata } from "next";
import EventPageClient from "./EventPageClient";

export const metadata: Metadata = {
  title: "ITME INDIA 2026 – FIDAS Fabric Inspection & Automation",
  description:
    "Join FIDAS by Ventura at the 12th India International Textile Machinery Exhibition (ITME India 2026) from 4th Dec to 9th Dec 2026 at IEML Greater Noida. Discover smart fabric inspection, automated grading, and IoT textile sensors.",
  keywords: [
    "ITME India 2026",
    "India International Textile Machinery Exhibition",
    "FIDAS textile exhibition",
    "fabric inspection automation",
    "textile machinery Greater Noida",
    "ASTM 4 point grading live demo",
    "Ventura textile solutions",
  ],
  openGraph: {
    title: "FIDAS at ITME INDIA 2026 | 12th Edition • IEML Greater Noida",
    description:
      "Experience next-generation automated fabric inspection and real-time mill intelligence live in action at ITME India 2026.",
    url: "https://fidas.in/events",
    siteName: "FIDAS",
    images: [
      {
        url: "/images/solutions/FIDAS_apparel_fabric_inspection_solution.jpg",
        width: 1200,
        height: 630,
        alt: "FIDAS at ITME India 2026 Exhibition",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FIDAS at ITME INDIA 2026 – 12th International Textile Machinery Exhibition",
    description:
      "Join us Dec 4–9, 2026 at IEML Greater Noida. Explore live fabric inspection AI and IoT hardware demos.",
    images: ["/images/solutions/FIDAS_apparel_fabric_inspection_solution.jpg"],
  },
};

export default function EventsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ExhibitionEvent",
    name: "ITME INDIA 2026 - 12th India International Textile Machinery Exhibition",
    startDate: "2026-12-04T10:00:00+05:30",
    endDate: "2026-12-09T18:00:00+05:30",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: "India Expo Centre & Mart (IEML)",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Plot No. 23 -25 & 27- 29 Knowledge Park - II",
        addressLocality: "Greater Noida",
        addressRegion: "Uttar Pradesh",
        postalCode: "201306",
        addressCountry: "IN",
      },
    },
    image: ["https://fidas.in/images/solutions/FIDAS_apparel_fabric_inspection_solution.jpg"],
    description:
      "The 12th edition of India International Textile Machinery Exhibition featuring FIDAS fabric inspection automation, IoT measurement sensors, and mill digitalization solutions.",
    organizer: {
      "@type": "Organization",
      name: "India ITME Society",
      url: "https://india-itme.com",
    },
    performer: {
      "@type": "Organization",
      name: "Ventura - FIDAS",
      url: "https://fidas.in",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="min-h-screen">
        <EventPageClient />
      </main>
    </>
  );
}
