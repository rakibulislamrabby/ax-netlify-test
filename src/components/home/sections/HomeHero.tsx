import { LucideIcon } from "@/components/LucideIcon";
import { HeroVisual } from "./HeroVisual";

const proofItems = [
  "No credit card required",
  "First insights in <30 min",
  "SOC 2 Type II certified",
];

export function HomeHero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-kicker fade">
          <div className="hero-kicker-dot" />
          Athena v2.0  Now in general availability
        </div>
        <h1 className="hero-title fade">847 alerts.</h1>
        <h2 className="hero-title-2 fade">
          <span className="hero-title-em">12 actually matter.</span>
        </h2>
        <p className="hero-sub fade">
          Athena ingests every finding from your AppSec stack, correlates them across
          code, dependencies, runtime, and live traffic, and delivers one ranked list
          of what to fix , with the PR already written.
        </p>
        <div className="hero-actions fade">
          <a href="/contact" className="btn btn-navy btn-lg">
            <LucideIcon name="calendar" />
            Book a Demo
          </a>
          <a href="/feature" className="btn btn-outline btn-lg">
            See how it works
            <LucideIcon name="arrow-right" />
          </a>
        </div>
        <div className="hero-proof fade">
          {proofItems.map((item) => (
            <div key={item} className="hero-proof-item">
              <LucideIcon name="check-circle-2" size={14} className="hero-proof-check" />
              {item}
            </div>
          ))}
        </div>
      </div>
      <HeroVisual />
    </section>
  );
}
