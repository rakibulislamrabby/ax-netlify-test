"use client";

import { LucideIcon } from "@/components/LucideIcon";
import "./HomeFaq.css";

interface FaqItemProps {
  question: string;
  answer: string;
}

export function FaqItem({ question, answer }: FaqItemProps) {
  return (
    <div className="faq-item">
      <div
        className="faq-q"
        role="button"
        tabIndex={0}
        onClick={(e) =>
          (e.currentTarget.parentElement as HTMLElement | null)?.classList.toggle("open")
        }
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            (e.currentTarget.parentElement as HTMLElement | null)?.classList.toggle("open");
          }
        }}
      >
        {question}
        <LucideIcon name="plus" size={18} className="faq-icon" />
      </div>
      <div className="faq-a">{answer}</div>
    </div>
  );
}

export function HomeFaq() {
  const items = [
    {
      q: "Does Athena replace our existing scanners?",
      a: "No. Athena augments your existing tools. We ingest from Snyk, Semgrep, Checkmarx, SonarQube, GitHub GHAS, and 25+ others. You keep your scanners — we make their output actionable.",
    },
    {
      q: "How does the AI prioritization actually work?",
      a: "Athena combines CVSS, EPSS (exploit prediction scoring), CISA KEV status, active WAF probe signals, code reachability analysis, and your business context. A CVSS 9.8 CVE in a library you don't call at runtime scores lower than a CVSS 7.2 in a public API actively being probed.",
    },
    {
      q: "How long does deployment take?",
      a: "Most teams see their first correlated findings within 30 minutes of connecting their first tool. Full deployment — including runtime monitoring and all integrations — typically takes less than a day.",
    },
    {
      q: "Is our source code ever stored by Athena?",
      a: "No. Athena processes findings metadata — file paths, vulnerability types, severity scores — not your source code. All data is encrypted at rest (AES-256) and in transit (TLS 1.3). We are SOC 2 Type II certified.",
    },
    {
      q: "What compliance frameworks are supported?",
      a: "Built-in compliance mapping for SOC 2 Type II, PCI DSS v4, ISO 27001, HIPAA, NIST SP 800-53, and OWASP ASVS. Audit-ready reports generated automatically. Enterprise customers can configure custom frameworks.",
    },
  ];

  return (
    <section className="section home-faq">
      <div className="section-inner">
        <div className="fade center">
          <p className="overline center">FAQ</p>
          <h2 className="section-title" style={{ fontSize: "clamp(32px,4vw,48px)" }}>
            Common questions
          </h2>
        </div>
        <div className="faq-max fade">
          {items.map((item) => (
            <FaqItem key={item.q} question={item.q} answer={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}
