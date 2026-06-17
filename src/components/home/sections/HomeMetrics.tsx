"use client";

import { useEffect, useState } from "react";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import "./HomeMetrics.css";

type MetricConfig = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

const metrics: MetricConfig[] = [
  { value: 94, suffix: "%", label: "Reduction in alert noise" },
  { value: 3, suffix: "×", label: "Faster mean time to remediate" },
  { value: 30, prefix: "<", suffix: "m", label: "Time to first insight" },
  { value: 100, suffix: "%", label: "Application layers covered" },
];

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    let start: number | null = null;
    let frame = 0;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [active, target, duration]);

  return count;
}

function MetricItem({
  metric,
  active,
}: {
  metric: MetricConfig;
  active: boolean;
}) {
  const count = useCountUp(metric.value, active);

  return (
    <div className="metric-item">
      <div className="metric-num" aria-label={`${metric.prefix ?? ""}${metric.value}${metric.suffix ?? ""}`}>
        {metric.prefix ?? ""}
        {count}
        {metric.suffix ?? ""}
      </div>
      <div className="metric-label">{metric.label}</div>
    </div>
  );
}

export function HomeMetrics() {
  const { ref, isIntersecting } = useIntersectionObserver({
    threshold: 0.25,
    triggerOnce: true,
  });

  return (
    <section className="section home-metrics">
      <div className="section-inner">
        <div ref={ref} className="metrics-strip fade">
          {metrics.map((item) => (
            <MetricItem key={item.label} metric={item} active={isIntersecting} />
          ))}
        </div>
      </div>
    </section>
  );
}
