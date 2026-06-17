"use client";

import { useEffect, useState } from "react";

interface OutlookBookingCalendarProps {
  src: string;
  title: string;
}

export function OutlookBookingCalendar({ src, title }: OutlookBookingCalendarProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="partner-booking-loading" aria-busy="true">
        <div className="partner-booking-loading-dot" />
        <p>Loading booking calendar…</p>
      </div>
    );
  }

  return (
    <iframe
      className="partner-booking-frame"
      src={src}
      title={title}
      width="100%"
      height={600}
      allow="clipboard-read; clipboard-write"
    />
  );
}

export const PARTNER_BOOKING_URL =
  "https://outlook.office.com/book/PartnershipPortal@axiler.com/?ismsaljsauthenabled";

export const DEMO_BOOKING_URL =
  "https://outlook.office.com/book/TrialRun@axiler.com/?ismsaljsauthenabled";
