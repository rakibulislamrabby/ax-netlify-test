import type { CSSProperties } from "react";
import { LucideIcon } from "@/components/LucideIcon";

const AGENT_CARDS = [
  {
    id: "waf-bypass",
    layer: "WAF",
    type: "hunt" as const,
    title: "Bypass pattern found",
    detail: "Resolve hunting evasion in live traffic",
    icon: "shield-alert",
    accent: "#ef4444",
    pos: "tl" as const,
    delay: "0s",
  },
  {
    id: "waf-fix",
    layer: "Resolve",
    type: "fix" as const,
    title: "Block rule deployed",
    detail: "WAF bypass patched · verified in prod",
    icon: "shield-check",
    accent: "#6366f1",
    pos: "tr" as const,
    delay: "0.7s",
  },
  {
    id: "sast-fix",
    layer: "SAST",
    type: "fix" as const,
    title: "Vuln remediated",
    detail: "Auto-fix merged · auth/login.php",
    icon: "code-2",
    accent: "#8b5cf6",
    pos: "bl" as const,
    delay: "1.4s",
  },
  {
    id: "threat-hunt",
    layer: "Resolve",
    type: "investigate" as const,
    title: "Threat hunt opened",
    detail: "INC-2401 · bypass chain investigation",
    icon: "search",
    accent: "#4fa8d8",
    pos: "br" as const,
    delay: "2.1s",
  },
];

const TYPE_LABEL = {
  hunt: "Hunting",
  fix: "Fixing",
  investigate: "Investigating",
};

export function AgentFloatingCards() {
  return (
    <div className="hv-agent-floats" aria-hidden="true">
      {AGENT_CARDS.map((card) => (
        <div
          key={card.id}
          className={`hv-agent-float hv-agent-float--${card.pos}`}
          style={{ animationDelay: card.delay, "--agent-accent": card.accent } as CSSProperties}
        >
          <div className="hv-agent-float__glow" />
          <div className="hv-agent-float__inner">
            <div className="hv-agent-float__head">
              <span
                className="hv-agent-float__icon"
                style={{ color: card.accent, background: `${card.accent}18` }}
              >
                <LucideIcon name={card.icon} size={12} />
              </span>
              <span className="hv-agent-float__layer">{card.layer}</span>
              <span className={`hv-agent-float__type hv-agent-float__type--${card.type}`}>
                <span className="hv-agent-float__pulse" />
                {TYPE_LABEL[card.type]}
              </span>
            </div>
            <p className="hv-agent-float__title">{card.title}</p>
            <p className="hv-agent-float__detail">{card.detail}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
