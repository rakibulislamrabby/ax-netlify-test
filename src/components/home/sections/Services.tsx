"use client";

import { useEffect, useState } from "react";
import { createIcons, icons } from "lucide";
import { LucideIcon } from "@/components/LucideIcon";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import "./Services.css";

const TABS_DATA = [
  {
    id: "financial-services",
    label: "Financial Services",
    cards: [
      {
        icon: "bar-chart-3",
        overline: "BANKING & FINTECH",
        title: "Financial Gateway Security",
        description:
          "Protect financial transactions, APIs, and customer data with advanced threat detection and compliance-ready security.",
        tags: ["Payment Fraud", "Account Takeover", "API Abuse"],
      },
      {
        icon: "shield",
        overline: "INSURANCE",
        title: "Insurance Platform Protection",
        description:
          "Secure digital insurance platforms from quote manipulation and fraudulent claims while ensuring compliance.",
        tags: ["Form Tampering", "Data Theft", "Rate Scraping"],
      },
      {
        icon: "candlestick-chart",
        overline: "INVESTMENT PLATFORMS",
        title: "Trading Security",
        description:
          "Protect trading platforms from automated bots and ensure fair access to market data.",
        tags: ["Market Manipulation", "Data Scraping", "Bot Trading"],
      },
    ],
  },
  {
    id: "ecommerce-retail",
    label: "E-commerce & Retail",
    cards: [
      {
        icon: "trending-up",
        overline: "RETAIL & DIGITAL",
        title: "E-Commerce Protection",
        description:
          "Prevent inventory hoarding, checkout abuse, and credential stuffing during high-traffic flash sales.",
        tags: ["Scalping", "Checkout Abuse", "Inventory Hoarding"],
      },
      {
        icon: "shield",
        overline: "MARKETPLACES",
        title: "Marketplace Integrity",
        description:
          "Ensure trust and safety by blocking fake reviews, account takeovers, and seller fraud.",
        tags: ["Review Fraud", "Seller Fraud", "Account Abuse"],
      },
      {
        icon: "bar-chart-3",
        overline: "LOYALTY PROGRAMS",
        title: "Reward Security",
        description:
          "Stop automated exploitation of loyalty points, gift cards, and promotional discounts.",
        tags: ["Points Fraud", "Promo Abuse", "Gift Card Theft"],
      },
    ],
  },
  {
    id: "healthcare",
    label: "Healthcare",
    cards: [
      {
        icon: "shield",
        overline: "PATIENT PORTALS",
        title: "Patient Data Security",
        description:
          "Secure patient health information (PHI) and portals against unauthorized access and data exfiltration.",
        tags: ["Data Exfiltration", "PHI Theft", "Unauthorized Access"],
      },
      {
        icon: "activity",
        overline: "CLINICAL TRIALS",
        title: "Research Integrity",
        description:
          "Protect proprietary medical research and clinical trial data from espionage and tampering.",
        tags: ["Data Tampering", "Espionage", "Research Theft"],
      },
      {
        icon: "stethoscope",
        overline: "TELEHEALTH",
        title: "Telehealth Platforms",
        description:
          "Ensure secure and compliant operations of remote health services and virtual consultations.",
        tags: ["Session Hijacking", "Compliance", "API Abuse"],
      },
    ],
  },
  {
    id: "saas-technology",
    label: "SaaS & Technology",
    cards: [
      {
        icon: "trending-up",
        overline: "CLOUD SERVICES",
        title: "Cloud Infrastructure",
        description:
          "Defend cloud management planes, APIs, and critical infrastructure from sophisticated threats.",
        tags: ["API Exploitation", "Resource Hijacking", "DDoS"],
      },
      {
        icon: "shield",
        overline: "B2B APPLICATIONS",
        title: "Enterprise App Security",
        description:
          "Secure enterprise applications against logic abuse, unauthorized access, and supply chain attacks.",
        tags: ["Logic Abuse", "Supply Chain", "Access Controls"],
      },
      {
        icon: "git-branch",
        overline: "DEV SEC OPS",
        title: "Development Pipelines",
        description:
          "Integrate security deeply into CI/CD pipelines to prevent secrets leakage and code tampering.",
        tags: ["Secrets Leakage", "Code Tampering", "Pipeline Attacks"],
      },
    ],
  },
];

export function Services() {
  const { ref: containerRef, isIntersecting } = useIntersectionObserver({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeTab, setActiveTab] = useState(TABS_DATA[0].id);
  const activeData = TABS_DATA.find((tab) => tab.id === activeTab) ?? TABS_DATA[0];

  useEffect(() => {
    createIcons({ icons });
  }, [activeTab, isIntersecting]);

  return (
    <section className="section home-services bg-tint" id="security-lifecycle">
      <div className="section-inner">
        <div
          ref={containerRef}
          className={`services-wrap fade${isIntersecting ? " visible" : ""}`}
        >
          <div className="services-header center">
            <p className="overline center">Tailored Security Solutions</p>
            <h2 className="section-title">Security Engineered For Every Industry</h2>
            <p className="section-sub">
              Whether in finance, healthcare, or retail, our AI-driven security modules
              adapt to your specific operational risks and compliance mandates seamlessly.
            </p>
          </div>

          <div className="services-panel">
            <div className="services-tabs" role="tablist" aria-label="Industry categories">
              {TABS_DATA.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`services-tab${activeTab === tab.id ? " active" : ""}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="services-cards" role="tabpanel">
              {activeData.cards.map((card, idx) => (
                <article key={`${activeData.id}-${idx}`} className="services-card">
                  <div className="services-card-icon">
                    <LucideIcon name={card.icon} size={22} />
                  </div>
                  <p className="services-card-overline">{card.overline}</p>
                  <h3 className="services-card-title">{card.title}</h3>
                  <p className="services-card-desc">{card.description}</p>
                  <div className="services-card-tags">
                    {card.tags.map((tag) => (
                      <span key={tag} className="services-card-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
