import { LucideIcon } from "@/components/LucideIcon";
import "./HomeCompare.css";

const before = [
  { strong: "847 unreviewed findings", text: "Across 7 separate tool dashboards" },
  { strong: "No shared context", text: "A CVE in a dep you don't call looks identical to one you do" },
  { strong: "3-day triage cycle", text: "Manual correlation by spreadsheet before any code gets fixed" },
  { strong: "No patch verification", text: "Did it actually get fixed? Check manually in 2 weeks" },
];

const after = [
  {
    strong: "One prioritized queue",
    text: "AI-ranked by real-world risk and cross-layer context — not hundreds of duplicate alerts",
  },
  {
    strong: "Full context per finding",
    text: "Exposure, reachability, active probes, and business impact  one view",
  },
  {
    strong: "<15 min to prioritize a release",
    text: "Open Athena. Review the queue. Assign and ship.",
  },
  {
    strong: "Auto-verified after every fix",
    text: "Athena watches the next deploy and confirms the vulnerability is gone",
  },
];

export function HomeCompare() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="section-inner">
        <div className="compare-grid fade">
          <div className="compare-panel before">
            <div className="compare-head">
              <div className="compare-dot" style={{ background: "var(--red)" }} />
              <span className="compare-head-lbl" style={{ color: "var(--text-3)" }}>
                Without Athena
              </span>
            </div>
            <figure className="compare-figure">
              <img
                src="/images/withoutathena.png"
                alt="Security engineer overwhelmed by disconnected AppSec tools and alert fatigue"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
            </figure>
            <div className="compare-body">
              {before.map((item) => (
                <div key={item.strong} className="ci">
                  <LucideIcon
                    name="x-circle"
                    size={15}
                    style={{ color: "var(--red)", flexShrink: 0, marginTop: 3 }}
                  />
                  <div className="ci-text">
                    <strong>{item.strong}</strong>
                    {item.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="compare-panel after">
            <div className="compare-head">
              <div className="compare-dot" style={{ background: "var(--sky)" }} />
              <span className="compare-head-lbl" style={{ color: "var(--sky)" }}>
                With Athena
              </span>
            </div>
            <figure className="compare-figure">
              <img
                src="/images/withathena2.png"
                alt="Athena orchestration layer correlating security tools into one prioritized workflow"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
            </figure>
            <div className="compare-body">
              {after.map((item) => (
                <div key={item.strong} className="ci">
                  <LucideIcon
                    name="check-circle-2"
                    size={15}
                    style={{ color: "var(--green)", flexShrink: 0, marginTop: 3 }}
                  />
                  <div className="ci-text">
                    <strong>{item.strong}</strong>
                    {item.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
