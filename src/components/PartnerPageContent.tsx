import {
  OutlookBookingCalendar,
  PARTNER_BOOKING_URL,
} from "@/components/booking/OutlookBookingCalendar";
import { LucideIcon } from "@/components/LucideIcon";

const benefits = [
  {
    n: "1",
    title: "Revenue Growth",
    body: "Access to high-margin cybersecurity solutions with competitive partner margins",
  },
  {
    n: "2",
    title: "Technical Support",
    body: "Comprehensive training, certification, and ongoing technical support",
  },
  {
    n: "3",
    title: "Marketing Support",
    body: "Co-marketing opportunities, lead generation, and sales enablement resources",
  },
  {
    n: "4",
    title: "Global Reach",
    body: "Expand your business internationally with our global presence",
  },
];

export function PartnerPageContent() {
  return (
    <div className="page">
      <div className="contact-grid">
        <div>
          <div className="contact-tag">Partner Program</div>
          <h1>
            Partner <span>with us</span>
          </h1>
          <p className="contact-para">
            Join our global network of cybersecurity partners. Together we protect
            businesses worldwide and grow your practice with the full ATHENA suite.
          </p>
          <div className="contact-methods">
            <div className="cm">
              <div className="cm-icon">
                <LucideIcon name="handshake" size={20} />
              </div>
              <div>
                <div className="cm-title">Channel & Reseller Partners</div>
                <div className="cm-val">
                  Co-sell ATHENA Shield, CodeGuard, Strike, and API Fortress.
                </div>
              </div>
            </div>
            <div className="cm">
              <div
                className="cm-icon"
                style={{
                  background: "var(--navy-dim)",
                  borderColor: "rgba(22,32,86,0.15)",
                  color: "var(--navy)",
                }}
              >
                <LucideIcon name="layers" size={20} />
              </div>
              <div>
                <div className="cm-title">Technology Partners</div>
                <div className="cm-val">
                  Integrate via API — SIEM, ticketing, cloud, and DevOps tooling.
                </div>
              </div>
            </div>
            <div className="cm">
              <div
                className="cm-icon"
                style={{
                  background: "var(--green-dim)",
                  borderColor: "rgba(5,150,105,0.15)",
                  color: "var(--green)",
                }}
              >
                <LucideIcon name="mail" size={20} />
              </div>
              <div>
                <div className="cm-title">Partner Inquiries</div>
                <div className="cm-val">
                  <a href="mailto:reachus@axiler.com">reachus@axiler.com</a> — reply
                  within 2 business days
                </div>
              </div>
            </div>
          </div>
          <div className="trust-box">
            <div className="trust-title">Partnership benefits</div>
            {benefits.map((item) => (
              <div key={item.n} className="partner-benefit">
                <span className="partner-benefit-num">{item.n}</span>
                <div>
                  <div className="partner-benefit-title">{item.title}</div>
                  <p className="partner-benefit-body">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="form-wrap partner-booking-wrap">
          <h2 className="form-title">Partnership Meeting</h2>
          <p className="form-sub">
            Schedule a partnership discussion with our team.
          </p>
          <OutlookBookingCalendar
            src={PARTNER_BOOKING_URL}
            title="Partnership Meeting"
          />
          <p className="form-note">
            Prefer email? Write to{" "}
            <a href="mailto:reachus@axiler.com">reachus@axiler.com</a>.{" "}
            <a href="/privacy-policy">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
