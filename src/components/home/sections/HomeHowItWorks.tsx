import "./HomeHowItWorks.css";

const steps = [
  {
    n: "01",
    title: "Connect",
    desc: "Plug in your existing SAST, SCA, DAST, WAF, runtime, and cloud tools. 30+ integrations, no rip-and-replace, first findings in 30 minutes.",
  },
  {
    n: "02",
    title: "Correlate",
    desc: "The AI engine cross-references findings across all four layers, eliminating duplicates and surfacing cross-source patterns invisible to any single tool.",
  },
  {
    n: "03",
    title: "Prioritize",
    desc: "Every finding gets a risk score built from CVSS, EPSS, active traffic probes, business context, and reachability. You see 12 items, not 847.",
  },
  {
    n: "04",
    title: "Remediate",
    desc: "Suggested fixes, auto-generated PRs, smart team routing, and patch verification. Athena confirms the loop is closed — verified, not assumed.",
  },
];

export function HomeHowItWorks() {
  return (
    <section className="section">
      <div className="section-inner">
        <div className="fade center">
          <p className="overline center">How it works</p>
          <h2 className="section-title">Detection to fix, closed loop</h2>
          <p className="section-sub">
            Athena doesn&apos;t stop at finding vulnerabilities. It closes the entire loop- automatically.
          </p>
        </div>
        <div className="how-steps fade">
          {steps.map((step) => (
            <div key={step.n} className="how-step">
              <div className="how-step-n">{step.n}</div>
              <h3 className="how-step-title">{step.title}</h3>
              <p className="how-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
