import { LucideIcon } from "@/components/LucideIcon";
import "./HomeCta.css";

export function HomeCta() {
  return (
    <section className="section home-cta" style={{ paddingTop: 0 }}>
      <div className="section-inner">
        <div className="cta-box fade">
          <div className="cta-grid-overlay" />
          <div className="cta-glow" />
          <h2 className="cta-title">
            Ready to close
            <br />
            <span className="cta-title-em">the loop?</span>
          </h2>
          <p className="cta-sub">
            See Athena correlating findings from your actual stack in a 30-minute live
            demo. No slides — just your data.
          </p>
          <div className="cta-actions">
            <a href="/contact" className="btn btn-white btn-lg">
              <LucideIcon name="calendar" />
              Book a Demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
