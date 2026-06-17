"use client";

import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import "./Integrations.css";

type IntegrationLogo = {
  name: string;
  src: string;
};

function toolLogo(file: string) {
  return `/assets/integration-tools/${encodeURIComponent(file)}`;
}

const INTEGRATION_LOGOS: IntegrationLogo[] = [
  { name: "Semgrep", src: toolLogo("semgrep.jpeg") },
  { name: "Snyk", src: toolLogo("snyk.svg") },
  { name: "Socket", src: toolLogo("socket.svg") },
  { name: "SonarQube", src: toolLogo("sonarqube.svg") },
  { name: "Aikido", src: toolLogo("aikido.jpeg") },
  { name: "Cloudflare", src: toolLogo("cloudflare.svg") },
  { name: "Wiz", src: toolLogo("wiz.jpeg") },
  { name: "Corgea", src: toolLogo("corgea.png") },
  { name: "GitHub", src: toolLogo("github.svg") },
  { name: "GitLab", src: toolLogo("gitlab.svg") },
  { name: "AWS", src: toolLogo("aws.svg") },
  { name: "GCP", src: toolLogo("gcp.svg") },
  { name: "Azure", src: toolLogo("azure.jpeg") },
  { name: "Slack", src: toolLogo("slack.svg") },
  { name: "Atlassian", src: toolLogo("atlassian.svg") },
  { name: "Monday.com", src: toolLogo("monday.svg") },
  { name: "Notion", src: toolLogo("notion.svg") },
];

function buildMarqueeRow(shift: number): IntegrationLogo[] {
  const count = INTEGRATION_LOGOS.length;
  return Array.from({ length: count }, (_, index) => {
    return INTEGRATION_LOGOS[(index + shift) % count];
  });
}

const INTEGRATION_ROWS: IntegrationLogo[][] = [
  buildMarqueeRow(0),
  buildMarqueeRow(6),
  buildMarqueeRow(12),
];

function IntegrationLogoTile({ logo }: { logo: IntegrationLogo }) {
  return (
    <div className="home-integrations__tile" title={logo.name}>
      <img
        src={logo.src}
        alt={`${logo.name} logo`}
        className="home-integrations__logo"
        width={96}
        height={32}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function IntegrationMarqueeSet({
  row,
  prefix,
  ariaHidden,
}: {
  row: IntegrationLogo[];
  prefix: string;
  ariaHidden?: boolean;
}) {
  return (
    <div className="home-integrations__set" aria-hidden={ariaHidden}>
      {row.map((logo, index) => (
        <IntegrationLogoTile
          key={`${prefix}-${index}-${logo.name}`}
          logo={logo}
        />
      ))}
    </div>
  );
}

function IntegrationRow({
  row,
  rowIndex,
  animating,
}: {
  row: IntegrationLogo[];
  rowIndex: number;
  animating: boolean;
}) {
  const trackClass = [
    "home-integrations__track",
    rowIndex !== 1 ? "home-integrations__track--reverse" : "",
    rowIndex === 1 ? "home-integrations__track--mid" : "",
    animating ? "" : "home-integrations__track--paused",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="home-integrations__row">
      <div className={trackClass}>
        <IntegrationMarqueeSet row={row} prefix={`row-${rowIndex}-a`} />
        <IntegrationMarqueeSet
          row={row}
          prefix={`row-${rowIndex}-b`}
          ariaHidden
        />
      </div>
    </div>
  );
}

export function Integrations() {
  const { ref, isIntersecting } = useIntersectionObserver<HTMLElement>({
    threshold: 0,
    rootMargin: "120px 0px",
    triggerOnce: false,
  });

  return (
    <section id="integrations" className="section home-integrations" ref={ref}>
      <div className="section-inner">
        <div className="home-integrations__header fade">
          <div className="home-integrations__eyebrow">Seamless integration</div>
          <h2 className="home-integrations__title">
            Integrates into ecosystems you already trust
          </h2>
          <p className="home-integrations__sub">
            Plug Athena into your SAST, DAST, WAF, SCA, and CSPM stack in
            minutes. Correlate findings across Semgrep, Snyk, Cloudflare, and
            the tools you already run with no rip-and-replace.
          </p>
        </div>
      </div>

      <div className="home-integrations__rows fade">
        {INTEGRATION_ROWS.map((row, rowIndex) => (
          <IntegrationRow
            key={rowIndex}
            row={row}
            rowIndex={rowIndex}
            animating={isIntersecting}
          />
        ))}
      </div>
    </section>
  );
}
