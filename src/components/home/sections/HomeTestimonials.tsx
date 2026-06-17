import { Stars } from "./Stars";
import "./HomeTestimonials.css";

const featured = {
  quote:
    "Implementing Athena has transformed the way we approach application security. Its real-time threat detection and automated protection have significantly reduced vulnerabilities, giving our team confidence and peace of mind.",
  initials: "NS",
  name: "Natasha Syed",
  role: "CEO, Skilledin Green",
};

const cards = [
  {
    quote:
      "I wanted to express my heartfelt appreciation for the outstanding protection Athena has provided. Its advanced application security capabilities and real-time threat detection have been invaluable in safeguarding our organization's digital assets. The Axiler team was very responsive and supportive throughout the engagement.",
    initials: "AM",
    name: "A M Ishtiaque Sarwar",
    company: "Managing Director, aamarPay",
  },
  {
    quote:
      "Axiler's security services helped us address and close our security gaps. They allowed us to resolve vulnerabilities quickly and efficiently. We appreciate their professional approach to securing our business environment.",
    initials: "SP",
    name: "Shahjalal Palash",
    company: "Head of IT, Renata PLC",
  },
  {
    quote:
      "Implementing Athena has transformed the way we approach application security. Its real-time threat detection and automated protection have significantly reduced vulnerabilities, giving our team confidence and peace of mind. Athena's intuitive interface and actionable insights make it an indispensable part of our security strategy.",
    initials: "NS",
    name: "Natasha Syed",
    company: "CEO, Skilledin Green",
  },
];

export function HomeTestimonials() {
  return (
    <section className="section home-testimonials bg-tint">
      <div className="section-inner">
        <div className="fade center" style={{ maxWidth: 800, margin: "0 auto" }}>
          <p className="overline center">What customers say</p>
          <p className="proof-big" style={{ marginTop: 32 }}>
            {featured.quote}
          </p>
          <div className="proof-attr">
            <div className="proof-avatar">{featured.initials}</div>
            <div style={{ textAlign: "left" }}>
              <div className="proof-name">{featured.name}</div>
              <div className="proof-role">{featured.role}</div>
            </div>
          </div>
        </div>
        <div className="proof-cards fade">
          {cards.map((card) => (
            <div key={`${card.initials}-${card.name}`} className="proof-card">
              <div className="proof-stars">
                <Stars />
              </div>
              <p className="proof-card-q">&ldquo;{card.quote}&rdquo;</p>
              <div className="proof-card-attr">
                <div className="proof-card-av">{card.initials}</div>
                <div>
                  <div className="proof-card-name">{card.name}</div>
                  <div className="proof-card-co">{card.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
