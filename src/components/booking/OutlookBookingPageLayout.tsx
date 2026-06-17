"use client";

import type { ReactNode } from "react";
import { LucideIcon } from "@/components/LucideIcon";
import { OutlookBookingCalendar } from "./OutlookBookingCalendar";

interface BookingBullet {
  title: string;
  body: string;
}

interface OutlookBookingPageLayoutProps {
  headingId?: string;
  eyebrow: string;
  title: string;
  titleEm?: string;
  intro: string;
  bullets: readonly BookingBullet[];
  partnersLabel?: string;
  bookingTitle: string;
  bookingSub: string;
  iframeSrc: string;
  iframeTitle: string;
  formNote?: ReactNode;
  onBookingAreaClick?: () => void;
}

export function OutlookBookingPageLayout({
  headingId,
  eyebrow,
  title,
  titleEm,
  intro,
  bullets,
  partnersLabel,
  bookingTitle,
  bookingSub,
  iframeSrc,
  iframeTitle,
  formNote,
  onBookingAreaClick,
}: OutlookBookingPageLayoutProps) {
  return (
    <div className="page">
      <div className="contact-grid">
        <div>
          <div className="contact-tag">{eyebrow}</div>
          <h1 id={headingId}>
            {titleEm ? (
              <>
                {title} <span>{titleEm}</span>
              </>
            ) : (
              title
            )}
          </h1>
          <p className="contact-para">{intro}</p>
          <div className="trust-box">
            {partnersLabel ? (
              <div className="trust-title">{partnersLabel}</div>
            ) : null}
            {bullets.map((item) => (
              <div key={item.title} className="booking-bullet">
                <LucideIcon name="check-circle-2" size={15} className="ti-check" />
                <div>
                  <div className="partner-benefit-title">{item.title}</div>
                  <p className="partner-benefit-body">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className="form-wrap partner-booking-wrap"
          onClick={onBookingAreaClick}
        >
          <h2 className="form-title">{bookingTitle}</h2>
          <p className="form-sub">{bookingSub}</p>
          <OutlookBookingCalendar src={iframeSrc} title={iframeTitle} />
          {formNote ? <div className="form-note">{formNote}</div> : null}
        </div>
      </div>
    </div>
  );
}
