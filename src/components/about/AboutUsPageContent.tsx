import Link from "next/link";
import { Brands } from "@/components/Brands";
import { LucideIcon } from "@/components/LucideIcon";
import "./AboutUsPageContent.css";

const stats = [
  { value: "2024", label: "Founded in Singapore" },
  { value: "20+", label: "Team members globally" },
  { value: "100+", label: "Engineering teams served" },
] as const;

const values = [
  {
    icon: "target",
    tone: "sky" as const,
    title: "Signal over noise",
    body: "Every feature we build is evaluated on one question: does this help security teams focus on what matters? If it adds noise, we don't ship it.",
  },
  {
    icon: "shield-check",
    tone: "navy" as const,
    title: "Trust is earned",
    body: "We are a security company. We hold ourselves to a higher standard — transparent about what we do with your data, proactive about our own security posture.",
  },
  {
    icon: "zap",
    tone: "green" as const,
    title: "Speed matters",
    body: "A vulnerability that takes 3 days to triage is a vulnerability that gets exploited. We obsess over time-to-fix because in security, speed is a safety property.",
  },
  {
    icon: "users",
    tone: "sky" as const,
    title: "Built with practitioners",
    body: "Our product is shaped by the security engineers who use it daily. Half our team came from AppSec, red teams, and platform security at major tech companies.",
  },
  {
    icon: "refresh-cw",
    tone: "navy" as const,
    title: "Closing the loop",
    body: "Detection without remediation is a spreadsheet. We believe the job isn't done until the fix is verified. Every feature pushes toward that complete loop.",
  },
  {
    icon: "globe",
    tone: "green" as const,
    title: "Open by default",
    body: "We publish our security research, contribute to open source, and believe a more secure open internet benefits everyone — including us.",
  },
] as const;

export function AboutUsPageContent() {
  return (
    <div className="about-page">
      <section className="hero about-page-hero">
        <div className="hero-glow" aria-hidden />
        <div className="about-page-hero__inner fade">
          <span className="tag">About Axiler</span>
          <h1 className="hero-title">
            Built by security engineers
            <br />
            <span>for security engineers</span>
          </h1>
          <p className="about-page-hero__sub">
            We spent years watching great security teams drown in alert noise. Athena
            is the platform we wished existed when we were on the other side of the
            terminal.
          </p>
          <div className="about-page-hero__actions">
            <Link href="/contact" className="btn btn-navy btn-lg">
              <LucideIcon name="calendar" />
              Book a Demo
            </Link>
            <Link href="/feature" className="btn btn-outline btn-lg">
              Explore the Platform
            </Link>
          </div>
        </div>
      </section>
      <Brands />


      <section className="section bg-tint about-section about-values">
        <div className="section-inner">
          <div className="about-section__header center fade">
            <p className="overline center">Our Values</p>
            <h2 className="section-title">How we build and operate</h2>
          </div>
          <div className="values-grid fade">
            {values.map((value) => (
              <article
                key={value.title}
                className="value-card"
              >
                <div className={`value-icon value-icon--${value.tone}`}>
                  <LucideIcon name={value.icon} size={20} />
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-p">{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

     
      <section className="section about-section about-cta">
        <div className="section-inner">
          <div className="cta-box fade">
            <div className="cta-grid" aria-hidden />
            <div className="cta-glow" aria-hidden />
            <h2 className="cta-title">
              Join us in
              <br />
              <em>closing the loop</em>
            </h2>
            <p className="cta-sub">
              We&apos;re hiring security engineers, AI researchers, and GTM builders
              who believe AppSec can be better.
            </p>
            <div className="cta-actions">
              <Link href="/contact" className="btn btn-white btn-lg">
                <LucideIcon name="briefcase" />
                View Open Roles
              </Link>
              <Link href="/contact" className="btn btn-ghost-white btn-lg">
                Book a Demo
                <LucideIcon name="arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
