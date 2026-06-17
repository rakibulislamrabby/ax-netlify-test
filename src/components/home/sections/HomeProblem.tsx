import "./HomeProblem.css";

export function HomeProblem() {
  return (
    <section className="section">
      <div className="section-inner">
        <p className="overline fade">The problem</p>
        <div className="problem-layout fade">
          <div className="problem-body">
            <h2 className="section-title">AppSec is drowning in its own signal</h2>
            <p style={{ marginTop: 20 }}>
              Your scanners are doing their job. The problem is you have seven of them,
              each speaking a different language, each writing to a different dashboard.
              The data is there. The context isn&apos;t.
            </p>
            <p>
              Security engineers spend more time correlating spreadsheets than fixing
              vulnerabilities. That&apos;s not a people problem , it&apos;s an architecture
              problem.
            </p>
          </div>
          <div className="problem-stats">
            <div className="ps">
              <div className="ps-num" style={{ color: "var(--red)" }}>
                847
              </div>
              <div className="ps-label">Findings per release cycle</div>
              <div className="ps-desc">
                The average enterprise AppSec stack produces hundreds of findings per
                sprint  most duplicates, dead code, or theoretical risk.
              </div>
            </div>
            <div className="ps">
              <div className="ps-num" style={{ color: "var(--amber)" }}>
                7+
              </div>
              <div className="ps-label">Disconnected tools</div>
              <div className="ps-desc">
                SAST, SCA, DAST, WAF, runtime, cloud  each with separate findings, separate
                severity scores, and zero correlation between them.
              </div>
            </div>
            <div className="ps">
              <div className="ps-num" style={{ color: "var(--sky)" }}>
                3 days
              </div>
              <div className="ps-label">Average triage time per release</div>
              <div className="ps-desc">
                That&apos;s 3 days of an engineer&apos;s week spent triaging, not fixing.
                Every sprint, every team, every quarter.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
