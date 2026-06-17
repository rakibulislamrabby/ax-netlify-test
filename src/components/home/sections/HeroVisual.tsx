import Image from "next/image";
import { LucideIcon } from "@/components/LucideIcon";
import { AgentFloatingCards } from "./AgentFloatingCards";
import { SecurityOverviewView } from "./SecurityOverviewView";
import "./HeroVisual.css";

type SidebarNavItem = {
  icon: string;
  label: string;
  active?: boolean;
  chevron?: boolean;
  agentic?: boolean;
  children?: SidebarNavItem[];
};

const sidebarNav: SidebarNavItem[] = [
  { icon: "layout-dashboard", label: "Overview", active: true },
  { icon: "shield", label: "WAF", chevron: true, agentic: true },
  { icon: "code-2", label: "SAST", chevron: true, agentic: true },
  { icon: "target", label: "DAST", chevron: true, agentic: true },
  {
    icon: "plug",
    label: "API Security",
    chevron: true,
    agentic: true,
    children: [{ icon: "cpu", label: "MCP Security", agentic: true }],
  },
  { icon: "message-square", label: "Chat" },
  { icon: "users", label: "User Management" },
  { icon: "settings", label: "Settings" },
];

function NavItemRow({
  item,
  child,
}: {
  item: SidebarNavItem;
  child?: boolean;
}) {
  const chevron = item.chevron;
  const agentic = item.agentic;

  return (
    <div
      className={[
        "hv-nav-item",
        "hv-nav-item--static",
        item.active ? "active" : "",
        agentic ? "hv-nav-item--agentic" : "",
        child ? "hv-nav-item--child" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-disabled="true"
    >
      <LucideIcon name={item.icon} size={child ? 12 : 13} />
      <span>{item.label}</span>
      {agentic ? (
        <span className="hv-nav-ai-icon" title="AI-powered">
          <LucideIcon name="sparkles" size={11} />
        </span>
      ) : null}
      {chevron ? (
        <LucideIcon name="chevron-down" size={12} className="hv-nav-chevron" />
      ) : null}
    </div>
  );
}

export function HeroVisual() {
  return (
    <div className="hero-visual fade">
      <AgentFloatingCards />

      <div className="hv-wrap">
        <div className="hv-agent-aura" aria-hidden="true" />
        <div className="hv-top-bar hv-top-bar--agentic" />

        <div className="hv-body">
          <aside className="hv-sidebar">
            <div className="hv-logo-row">
              <Image
                src="/images/Axiler-Logo-use-light.png"
                alt="Axiler"
                width={1491}
                height={533}
                style={{ height: 22, width: "auto" }}
                priority
              />
            </div>

            <nav className="hv-nav pt-2" aria-label="Platform modules">
              {sidebarNav.map((item) => (
                <div key={item.label} className="hv-nav-group">
                  <NavItemRow item={item} />
                  {"children" in item && item.children
                    ? item.children.map((child) => (
                        <NavItemRow key={child.label} item={child} child />
                      ))
                    : null}
                </div>
              ))}
            </nav>
          </aside>

          <div className="hv-main">
            <div className="hv-header">
              <div>
                <div className="hv-title-row">
                  <div className="hv-title">Security Overview</div>
                  <span className="hv-agent-chip" title="AI-powered">
                    <LucideIcon name="sparkles" size={12} />
                  </span>
                </div>
                <div className="hv-subtitle">Autonomous control across WAF, SAST &amp; DAST</div>
              </div>
              <div className="hv-header-actions">
                <span className="hv-pill hv-pill--agent">
                  <LucideIcon name="radio" size={10} />
                  Live
                </span>
                <span className="hv-avatar">RI</span>
              </div>
            </div>

            <SecurityOverviewView />
          </div>
        </div>
      </div>
    </div>
  );
}
