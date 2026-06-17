import Link from "next/link";
import { LucideIcon } from "@/components/LucideIcon";
import "./Footer.css";

interface FooterProps {
  variant?: "full" | "compact";
}

const complianceBadges = [
  {
    name: "SOC 2 Type II",
    status: "Compliant",
    src: "/assets/logos/soc2-logo.svg",
  },
  {
    name: "ISO 27001",
    status: "Compliant",
    src: "/assets/logos/iso-logo.svg",
  },
] as const;

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/axiler",
    icon: "/assets/logos/linkedin-logo.svg",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61570381045035",
    icon: "/assets/logos/facebook-logo.svg",
  },
] as const;

export function Footer({ variant = "full" }: FooterProps) {
  if (variant === "compact") {
    return (
      <footer className="site-footer site-footer--compact">
        <div className="footer-inner">
          <span className="footer-copy">
            © 2026 Axiler, Inc. All rights reserved.
          </span>
          <div className="footer-links">
            <Link href="/">Home</Link>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-condition">Terms</Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="footer-glow" aria-hidden />
      <div className="footer-watermark" aria-hidden>
        Close the Loop
      </div>

      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-logo-link">
              <img src="/images/Axiler-Logo-use-light.png" alt="Axiler" />
            </Link>
            <p className="footer-tagline">
              AI-native application security that unifies detection,
              prioritization, and remediation into a single closed loop.
            </p>
            <Link href="/contact" className="footer-cta-pill">
              <LucideIcon name="calendar" size={14} />
              Book a Demo
            </Link>
          </div>

          <div className="footer-col">
            <h4>Product</h4>
            <Link href="/feature">Features</Link>
            <Link href="/products">Products</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/feature">Integrations</Link>
            <Link href="/contact">Book a Demo</Link>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <Link href="/about-us">About Us</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/partner">Partners</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <Link href="/blog">AppSec Blog</Link>
            <Link href="/feature">How Athena Works</Link>
            <Link href="/about-us">Our Story</Link>
          </div>

          <div className="footer-col">
            <h4>Connect</h4>
            <a href="mailto:reachus@axiler.com" className="footer-email">
              reachus@axiler.com
            </a>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-condition">Terms of Service</Link>
            <Link href="/refund-policy">Refund Policy</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-meta">
            <p className="footer-copy">
              © 2026 Axiler, Inc. All rights reserved.
            </p>
            <div className="footer-location">
              <span className="footer-location-dot" aria-hidden />
              <address className="footer-address">
                111 Somerset Road #08-10A
                <br />
                Singapore 238164
              </address>
            </div>
          </div>

          <div className="footer-badges">
            {complianceBadges.map((badge) => (
              <div key={badge.name} className="footer-badge">
                <img src={badge.src} alt="" className="footer-badge-logo" />
                <div className="footer-badge-label">
                  <span className="footer-badge-name">{badge.name}</span>
                  <span className="footer-badge-status">{badge.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="footer-social">
            <h4>Follow us</h4>
            <div className="footer-social-links">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer-social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                >
                  <img src={link.icon} alt="" width={18} height={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
