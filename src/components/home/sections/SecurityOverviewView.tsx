import { ResolveChatPopup } from "./ResolveChatPopup";

const KPI_CARDS = [
  {
    key: "waf",
    value: "5,674",
    trend: "up" as const,
    spark: "M0,18 L8,14 L16,16 L24,10 L32,12 L40,4",
  },
  {
    key: "sast",
    value: "8,346",
    trend: "up" as const,
    spark: "M0,16 L8,12 L16,14 L24,8 L32,10 L40,6",
  },
  {
    key: "hunt",
    value: "3",
    trend: "down" as const,
    spark: "M0,6 L8,10 L16,8 L24,14 L32,12 L40,18",
  },
];

function Sparkline({ path, trend }: { path: string; trend: "up" | "down" }) {
  return (
    <svg className="hv-so-spark" viewBox="0 0 40 22" aria-hidden="true">
      <path
        d={path}
        fill="none"
        stroke={trend === "up" ? "#22c55e" : "#ef4444"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SkeletonPanel({ tall }: { tall?: boolean }) {
  return (
    <div className={`hv-so-shimmer hv-so-shimmer--panel${tall ? " hv-so-shimmer--panel-tall" : ""}`}>
      <span className="hv-so-shimmer hv-so-shimmer--line hv-so-shimmer--line-wide" />
      <span className="hv-so-shimmer hv-so-shimmer--line" />
      <span className="hv-so-shimmer hv-so-shimmer--line hv-so-shimmer--line-short" />
    </div>
  );
}

export function SecurityOverviewView() {
  return (
    <div className="hv-so-view">
      <div className="hv-so-kpi-row">
        {KPI_CARDS.map((card) => (
          <div key={card.key} className="hv-so-kpi-card">
            <span className="hv-so-shimmer hv-so-shimmer--label" />
            <div className="hv-so-kpi-body">
              <span className="hv-so-kpi-value">{card.value}</span>
              <Sparkline path={card.spark} trend={card.trend} />
            </div>
          </div>
        ))}
      </div>

      <SkeletonPanel tall />

      <div className="hv-so-shimmer-row">
        <SkeletonPanel />
        <SkeletonPanel />
      </div>

      <ResolveChatPopup />
    </div>
  );
}
