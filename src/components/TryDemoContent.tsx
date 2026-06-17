import { OutlookBookingPageLayout } from "@/components/booking/OutlookBookingPageLayout";
import { DEMO_BOOKING_URL } from "@/components/booking/OutlookBookingCalendar";

const BULLETS = [
  {
    title: "AI-Powered Security Automation",
    body: "Leverage intelligent automation for faster detection, triage, and response across your cloud environment.",
  },
  {
    title: "Continuous Risk Visibility",
    body: "Always-on monitoring and clear security insights to prioritize what matters most.",
  },
  {
    title: "Compliance-Ready by Design",
    body: "Support security governance with audit-friendly controls aligned to common standards.",
  },
  {
    title: "Built for Modern Teams",
    body: "Designed to streamline collaboration between security and engineering with practical, actionable outputs.",
  },
  {
    title: "24/7 Automated Monitoring",
    body: "Continuous security monitoring with instant alerts and automated remediation.",
  },
] as const;

export function TryDemoContent() {
  return (
    <OutlookBookingPageLayout
      headingId="try-demo-heading"
      eyebrow="Book a session"
      title="Schedule a"
      titleEm="Demo"
      intro="Discover how Axiler's automated security solutions can protect your cloud infrastructure."
      bullets={BULLETS}
      partnersLabel="Trusted by industry leaders"
      bookingTitle="Book a Demo"
      bookingSub="Pick a time that works for you — we'll walk through ATHENA on your stack."
      iframeSrc={DEMO_BOOKING_URL}
      iframeTitle="Schedule a demo with Axiler"
      formNote={
        <>
          Questions? Email{" "}
          <a href="mailto:hello@axiler.io">hello@axiler.io</a>.{" "}
          <a href="/privacy-policy">Privacy Policy</a>
        </>
      }
    />
  );
}
