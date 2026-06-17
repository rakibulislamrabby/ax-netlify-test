import { LucideIcon } from "@/components/LucideIcon";
import { AiVulnReducer } from "./AiVulnReducer";
import "./HomeLayers.css";

const layers = [
  {
    num: "LAYER 01",
    icon: "code-2",
    iconClass: "ic-sky",
    title: "Code",
    desc: "Native SAST plus integrations with Semgrep, Checkmarx, SonarQube. Finds vulnerabilities before they ship  with AI-filtered false positives so devs don't tune out.",
    tags: ["SAST", "Semgrep", "GHAS", "20+ languages"],
  },
  {
    num: "LAYER 02",
    icon: "package",
    iconClass: "ic-navy",
    title: "Dependencies",
    desc: "SCA across all package managers. Real-time CVE matching against NVD, OSV, and CISA KEV. EPSS scoring to prioritize CVEs most likely to be actively exploited.",
    tags: ["SCA", "Snyk", "CVE/EPSS", "License"],
  },
  {
    num: "LAYER 03",
    icon: "activity",
    iconClass: "ic-green",
    title: "Runtime",
    desc: "eBPF-based behavioral monitoring in production. Learns your app's normal patterns and flags deviations  data exfil, privilege escalation, lateral movement  zero code changes.",
    tags: ["eBPF", "Runtime", "Anomaly", "K8s/Docker"],
  },
  {
    num: "LAYER 04",
    icon: "wifi",
    iconClass: "ic-amber",
    title: "Traffic",
    desc: "WAF integration and real-time traffic inspection. When an attacker probes a URL mapped to a known code vulnerability, that finding moves to #1 automatically.",
    tags: ["WAF", "Cloudflare", "AWS WAF", "API Sec"],
  },
];

const coreTags = [
  "Cross-layer correlation",
  "CVSS + EPSS + context",
  "Live exploit intel",
  "94% noise reduction",
];

export function HomeLayers() {
  return (
    <section className="section home-layers bg-tint">
      <div className="section-inner">
        <div className="fade center">
          <p className="overline center">Platform</p>
          <h2 className="section-title">Every layer. One queue.</h2>
          <p className="section-sub">
            Most platforms pick a layer and stop. Athena covers all four  and connects
            them.
          </p>
        </div>
        <div className="layers-grid fade">
          {layers.map((layer) => (
            <div key={layer.title} className="layer-card">
              <div className="layer-card-top">
                <div className="layer-num">{layer.num}</div>
                <div className={`layer-icon ${layer.iconClass}`}>
                  <LucideIcon name={layer.icon} size={20} />
                </div>
              </div>
              <h3 className="layer-title">{layer.title}</h3>
              <p className="layer-desc">{layer.desc}</p>
              <div className="layer-tags">
                {layer.tags.map((tag) => (
                  <span key={tag} className="layer-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="layer-ai fade">
          <div>
            <div className="layer-num">THE CORE</div>
            <div
              className="layer-icon ic-ai"
              style={{ marginBottom: 18 }}
            >
              <LucideIcon name="sparkles" size={20} />
            </div>
            <h3 className="layer-title" style={{ fontSize: 22, marginBottom: 12 }}>
              AI Correlation Engine
            </h3>
            <p className="layer-desc" style={{ fontSize: 15, marginBottom: 20 }}>
              Ingests every finding from every layer, eliminates duplicates, connects
              related signals across sources, and scores each vulnerability against live
              exploit intelligence. The output isn&apos;t 847 alerts  it&apos;s 12 ranked
              actions, each one explained.
            </p>
            <div className="layer-tags">
              {coreTags.map((tag) => (
                <span key={tag} className="layer-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="layer-ai-vis">
            <AiVulnReducer />
          </div>
        </div>
      </div>
    </section>
  );
}
