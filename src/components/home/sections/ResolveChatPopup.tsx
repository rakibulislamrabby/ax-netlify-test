"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LucideIcon } from "@/components/LucideIcon";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const USER_MESSAGE = "What should I prioritize first?";
const USER_YES = "Yes please";

function toolLogo(file: string) {
  return `/assets/integration-tools/${encodeURIComponent(file)}`;
}

const DETECTION_INTEGRATIONS = [
  { label: "Cloudflare WAF", src: toolLogo("logo (25).svg") },
  { label: "Semgrep Cloud SAST", src: toolLogo("logo (11).svg") },
  { label: "Snyk", src: toolLogo("logo (12).svg") },
  { label: "Probely DAST", icon: "radar" as const },
  { label: "CSPM", src: toolLogo("logo (24).svg") },
];

const ATHENA_REMEDIATION = [
  { tag: "Athena WAF", icon: "shield" as const, action: "Push AI rule to block live attacks" },
  { tag: "Athena SAST", icon: "code-2" as const, action: "Apply verified code fixes" },
  { tag: "Athena DAST", icon: "target" as const, action: "Retest and close the gap" },
] as const;

const PRIORITY_ITEMS = [
  { label: "Live attack risk", score: "9.9", sources: "WAF + code scan" },
  { label: "Login exposure", score: "9.8", sources: "Code + WAF" },
  { label: "Staging gap", score: "9.4", sources: "DAST + live traffic" },
];

const REMEDIATION_ACTIONS = ATHENA_REMEDIATION;

function TypingDots({ resolve }: { resolve?: boolean }) {
  return (
    <div
      className={`hv-chat-typing${resolve ? " hv-chat-typing--resolve" : ""}`}
      aria-hidden="true"
    >
      <span />
      <span />
      <span />
    </div>
  );
}

function UserRow({
  children,
  typing,
}: {
  children?: React.ReactNode;
  typing?: boolean;
}) {
  return (
    <div className="hv-chat-row hv-chat-row--user hv-chat-row--in">
      <span className="hv-chat-avatar hv-chat-avatar--user">RI</span>
      <div
        className={`hv-chat-bubble hv-chat-bubble--user${typing ? " hv-chat-bubble--typing" : ""}`}
      >
        {typing ? <TypingDots /> : children}
      </div>
    </div>
  );
}

function ResolveRow({
  children,
  typing,
  continued,
  delay,
}: {
  children?: React.ReactNode;
  typing?: boolean;
  continued?: boolean;
  delay?: boolean;
}) {
  return (
    <div
      className={`hv-chat-row hv-chat-row--resolve hv-chat-row--in${continued ? " hv-chat-row--continued" : ""}${delay ? " hv-chat-row--delay" : ""}`}
    >
      {!continued ? (
        <span className="hv-chat-avatar hv-chat-avatar--resolve">
          <LucideIcon name="message-square" size={10} />
        </span>
      ) : null}
      <div
        className={`hv-chat-bubble hv-chat-bubble--resolve${typing ? " hv-chat-bubble--typing" : ""}`}
      >
        {typing ? <TypingDots resolve /> : children}
      </div>
    </div>
  );
}

function IntegrationLogo({
  src,
  icon,
}: {
  src?: string;
  icon?: "radar";
}) {
  if (src) {
    return (
      <span className="hv-chat-int-search__logo">
        <img src={src} alt="" width={12} height={12} />
      </span>
    );
  }

  return (
    <span className="hv-chat-int-search__logo hv-chat-int-search__logo--icon">
      <LucideIcon name={icon!} size={10} />
    </span>
  );
}

function IntegrationSearchPanel({
  connectedCount,
  showCorrelate,
  showAthena,
}: {
  connectedCount: number;
  showCorrelate: boolean;
  showAthena: boolean;
}) {
  const visible = DETECTION_INTEGRATIONS.slice(0, connectedCount);

  return (
    <div className="hv-chat-int-search">
      <div className="hv-chat-int-search__head">
        <LucideIcon name="chevron-down" size={10} />
        <LucideIcon name="search" size={10} />
        <span>Connecting your security tools...</span>
      </div>

      {visible.length > 0 ? (
        <div className="hv-chat-int-search__list">
          {visible.map((item) => (
            <div key={item.label} className="hv-chat-int-search__row hv-chat-int-search__row--in">
              <IntegrationLogo src={item.src} icon={item.icon} />
              <span className="hv-chat-int-search__status">{item.label} (connected)</span>
            </div>
          ))}
        </div>
      ) : null}

      {showCorrelate ? (
        <>
          <div className="hv-chat-int-search__divider" />
          <p className="hv-chat-int-search__action">
            <strong>3,201 findings</strong> matched and ranked across your stack.
          </p>
        </>
      ) : null}

      {showAthena ? (
        <div className="hv-chat-athena-bridge hv-chat-athena-bridge--in">
          <span className="hv-chat-athena-bridge__icon">
            <LucideIcon name="sparkles" size={10} />
          </span>
          <div className="hv-chat-athena-bridge__copy">
            <span className="hv-chat-athena-bridge__label">Axiler Athena</span>
            <span className="hv-chat-athena-bridge__text">
              Connected your tools and prepared fixes through WAF, SAST, and DAST.
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function PriorityPanel() {
  return (
    <div className="hv-chat-priority">
      <p className="hv-chat-bubble__lead">Top 3 to fix first</p>
      <ul className="hv-chat-priority-list">
        {PRIORITY_ITEMS.map((item) => (
          <li key={item.label}>
            <div className="hv-chat-priority-main">
              <span className="hv-chat-priority-label">{item.label}</span>
              <span className="hv-chat-priority-score">{item.score}</span>
            </div>
            <span className="hv-chat-priority-source">{item.sources}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RemediationPanel({
  showApproval,
  visibleSteps,
}: {
  showApproval: boolean;
  visibleSteps: number;
}) {
  return (
    <div className="hv-chat-remediation">
      <p className="hv-chat-remediation__lead">Athena is applying fixes layer by layer.</p>
      <ul className="hv-chat-remediation__list">
        {REMEDIATION_ACTIONS.map((item, index) => (
          <li
            key={item.tag}
            className={index < visibleSteps ? "hv-chat-remediation__step--in" : ""}
          >
            <LucideIcon name={item.icon} size={9} />
            <span>
              <strong>{item.tag}</strong> {item.action}
            </span>
          </li>
        ))}
      </ul>

      {showApproval ? (
        <div className="hv-chat-remediation__approval hv-chat-remediation__approval--in">
          <p className="hv-chat-remediation__prompt">Approve fixes with Athena?</p>
          <div className="hv-chat-remediation__actions">
            <button type="button" className="hv-chat-btn hv-chat-btn--ghost" tabIndex={-1}>
              Review
            </button>
            <button type="button" className="hv-chat-btn hv-chat-btn--approve" tabIndex={-1}>
              Approve and fix
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

const NEWS_ITEMS = [
  "Mythos, GPT-5.5 Cyber, and frontier models are finding vulnerabilities faster than humans.",
  "Vulnerability findings surged 500%+ as autonomous scanners flood AppSec pipelines.",
  "CISA KEV additions hit a quarterly record while patch windows stay flat.",
  "3,200+ open findings is the new normal for mid-market engineering teams.",
] as const;

const NEWS_SOURCES = ["Security Intel", "Threat Feed", "Industry Wire", "Axiler Brief"] as const;

const NEWS_DROP_MS = 1300;
const NEWS_FINAL_HOLD_MS = 2400;

function highlightPercents(headline: string) {
  const parts = headline.split(/(\d+(?:,\d{3})*%\+?)/g);

  return parts.map((part, idx) => {
    if (!part) return null;
    const isPercent = part.includes("%");
    return isPercent ? (
      <span key={idx} className="hv-news-hook__percent">
        {part}
      </span>
    ) : (
      <span key={idx}>{part}</span>
    );
  });
}

function NewsHook({ onComplete }: { onComplete: () => void }) {
  const [revealedCount, setRevealedCount] = useState(0);
  const stackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || revealedCount === 0) return;
    stack.scrollTo({ top: stack.scrollHeight, behavior: "smooth" });
  }, [revealedCount]);

  useEffect(() => {
    let cancelled = false;
    let timeoutId = 0;
    let index = 0;

    const revealNext = () => {
      if (cancelled) return;
      index += 1;
      setRevealedCount(index);

      if (index < NEWS_ITEMS.length) {
        timeoutId = window.setTimeout(revealNext, NEWS_DROP_MS);
        return;
      }

      timeoutId = window.setTimeout(() => {
        if (!cancelled) onComplete();
      }, NEWS_FINAL_HOLD_MS);
    };

    timeoutId = window.setTimeout(revealNext, 500);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [onComplete]);

  return (
    <div className="hv-news-hook hv-news-hook--in">
      <div ref={stackRef} className="hv-news-hook__stack">
        {NEWS_ITEMS.map((headline, index) => {
          const isIn = index < revealedCount;
          if (!isIn) return null;

          const stackOffset = revealedCount - 1 - index;

          return (
            <article
              key={headline}
              className={`hv-ios-notif${index === revealedCount - 1 ? " hv-ios-notif--latest" : ""}`}
              style={
                {
                  "--stack-offset": stackOffset,
                  zIndex: 20 - stackOffset,
                } as React.CSSProperties
              }
            >
              <span className="hv-ios-notif__icon" aria-hidden="true">
                🔔
              </span>
              <div className="hv-ios-notif__body-wrap">
                <div className="hv-ios-notif__meta">
                  <span className="hv-ios-notif__app">{NEWS_SOURCES[index]}</span>
                  <span className="hv-ios-notif__time">now</span>
                </div>
                <p className="hv-ios-notif__body">{highlightPercents(headline)}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function buildChatTimeline(
  setStage: (n: number) => void,
  setConnectedCount: (n: number) => void,
  setShowCorrelate: (v: boolean) => void,
  setShowAthena: (v: boolean) => void,
  setRemediationSteps: (n: number) => void,
  setShowNews: (v: boolean) => void,
  setNewsKey: (fn: (k: number) => number) => void
) {
  const steps: Array<{ delay: number; run: () => void }> = [
    { delay: 3000, run: () => {} },
    { delay: 3000, run: () => setStage(2) },
    { delay: 2600, run: () => setStage(3) },
    { delay: 3400, run: () => setStage(4) },
    { delay: 2400, run: () => setStage(5) },
    { delay: 2600, run: () => setStage(6) },
    { delay: 2400, run: () => setStage(7) },
    {
      delay: 2200,
      run: () => {
        setStage(8);
        setConnectedCount(0);
        setShowCorrelate(false);
        setShowAthena(false);
        setRemediationSteps(0);
      },
    },
  ];

  DETECTION_INTEGRATIONS.forEach((_, index) => {
    steps.push({
      delay: 1100,
      run: () => setConnectedCount(index + 1),
    });
  });

  steps.push(
    { delay: 1800, run: () => setShowCorrelate(true) },
    { delay: 2000, run: () => setShowAthena(true) },
    { delay: 2800, run: () => setStage(9) },
    { delay: 3200, run: () => setStage(10) },
    { delay: 1400, run: () => setRemediationSteps(1) },
    { delay: 1400, run: () => setRemediationSteps(2) },
    { delay: 1400, run: () => setRemediationSteps(3) },
    { delay: 2600, run: () => setStage(11) },
    {
      delay: 6000,
      run: () => {
        setStage(0);
        setShowNews(true);
        setConnectedCount(0);
        setShowCorrelate(false);
        setShowAthena(false);
        setRemediationSteps(0);
        setNewsKey((key) => key + 1);
      },
    }
  );

  return steps;
}

export function ResolveChatPopup() {
  const [stage, setStage] = useState(0);
  const [showNews, setShowNews] = useState(true);
  const [newsKey, setNewsKey] = useState(0);
  const [connectedCount, setConnectedCount] = useState(0);
  const [showCorrelate, setShowCorrelate] = useState(false);
  const [showAthena, setShowAthena] = useState(false);
  const [remediationSteps, setRemediationSteps] = useState(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const chatCleanupRef = useRef<(() => void) | null>(null);
  const { ref: visibilityRef, isIntersecting } = useIntersectionObserver<HTMLDivElement>({
    threshold: 0.08,
    rootMargin: "0px",
    triggerOnce: false,
  });

  const stopChatTimeline = useCallback(() => {
    chatCleanupRef.current?.();
    chatCleanupRef.current = null;
  }, []);

  const startChatTimeline = useCallback(() => {
    stopChatTimeline();

    let cancelled = false;
    let timeoutId = 0;
    const steps = buildChatTimeline(
      setStage,
      setConnectedCount,
      setShowCorrelate,
      setShowAthena,
      setRemediationSteps,
      setShowNews,
      setNewsKey
    );

    const runStep = (index: number) => {
      if (cancelled) return;

      const step = steps[index];
      step.run();

      const nextIndex = index + 1;
      if (nextIndex >= steps.length) return;

      timeoutId = window.setTimeout(() => runStep(nextIndex), step.delay);
    };

    timeoutId = window.setTimeout(() => runStep(0), 0);

    chatCleanupRef.current = () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [stopChatTimeline]);

  const handleNewsComplete = useCallback(() => {
    setShowNews(false);
    setStage(1);
    setConnectedCount(0);
    setShowCorrelate(false);
    setShowAthena(false);
    setRemediationSteps(0);
    startChatTimeline();
  }, [startChatTimeline]);

  useEffect(() => {
    if (!isIntersecting) {
      stopChatTimeline();
    }
  }, [isIntersecting, stopChatTimeline]);

  useEffect(() => {
    return () => stopChatTimeline();
  }, [stopChatTimeline]);

  useEffect(() => {
    if (!isIntersecting) return;
    const body = bodyRef.current;
    if (!body) return;
    body.scrollTo({ top: body.scrollHeight, behavior: "auto" });
  }, [isIntersecting, stage, connectedCount, showCorrelate, showAthena, remediationSteps]);

  const overlayVisible = showNews || stage >= 1;
  const chatVisible = !showNews && stage >= 1;

  return (
    <div
      ref={visibilityRef}
      className={`hv-resolve-chat-overlay${overlayVisible ? " hv-resolve-chat-overlay--in" : ""}`}
      aria-hidden="true"
    >
      {isIntersecting ? (
        <>
          {showNews ? <NewsHook key={newsKey} onComplete={handleNewsComplete} /> : null}
          <div className={`hv-resolve-chat${chatVisible ? " hv-resolve-chat--in" : ""}`}>
        <div className="hv-resolve-chat__head">
          <span className="hv-resolve-chat__head-icon">
            <LucideIcon name="message-square" size={10} />
          </span>
          <span className="hv-resolve-chat__head-title">Axiler Resolve</span>
          <span className="hv-resolve-chat__head-ai" title="AI-powered">
            <LucideIcon name="sparkles" size={9} />
          </span>
        </div>

        <div ref={bodyRef} className="hv-resolve-chat__body">
          {stage === 1 ? <UserRow typing /> : null}

          {stage >= 2 ? (
            <UserRow>
              <p>{USER_MESSAGE}</p>
            </UserRow>
          ) : null}

          {stage === 3 ? <ResolveRow typing /> : null}

          {stage >= 4 ? (
            <ResolveRow>
              <p className="hv-chat-offer">
                I see your usual remediation timeline is <strong>260 days</strong>. I can help
                you resolve those in minutes. Want me to do that?
              </p>
            </ResolveRow>
          ) : null}

          {stage === 5 ? <UserRow typing /> : null}

          {stage >= 6 ? (
            <UserRow>
              <p>{USER_YES}</p>
            </UserRow>
          ) : null}

          {stage === 7 ? <ResolveRow typing /> : null}

          {stage >= 8 ? (
            <ResolveRow continued={stage >= 9}>
              <IntegrationSearchPanel
                connectedCount={connectedCount}
                showCorrelate={showCorrelate}
                showAthena={showAthena}
              />
            </ResolveRow>
          ) : null}

          {stage >= 9 ? (
            <ResolveRow continued delay>
              <PriorityPanel />
            </ResolveRow>
          ) : null}

          {stage >= 10 ? (
            <ResolveRow continued delay>
              <RemediationPanel
                showApproval={stage >= 11}
                visibleSteps={remediationSteps}
              />
            </ResolveRow>
          ) : null}
        </div>
      </div>
        </>
      ) : null}
    </div>
  );
}
