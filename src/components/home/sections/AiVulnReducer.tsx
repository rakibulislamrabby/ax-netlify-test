import { LucideIcon } from "@/components/LucideIcon";
import "./AiVulnReducer.css";

const incomingChips = [
  "SQLi",
  "XSS",
  "CVE-2024",
  "RCE",
  "LFI",
  "SSRF",
  "Auth",
  "XXE",
  "CSRF",
  "SAST",
  "DAST",
  "WAF",
];

const prioritizedItems = [
  { title: "SQL Injection", meta: "Live traffic probe", score: "9.8" },
  { title: "libxz RCE", meta: "CISA KEV listed", score: "9.1" },
  { title: "Auth bypass", meta: "Staging + runtime", score: "8.4" },
];

export function AiVulnReducer() {
  return (
    <div className="ai-reduce" aria-hidden>
      <div className="ai-reduce__pipeline">
        <div className="ai-reduce__stage ai-reduce__stage--in">
          <div className="ai-reduce__stage-head">
            <span className="ai-reduce__stage-label">Incoming flood</span>
            <span className="ai-reduce__badge ai-reduce__badge--alert">Noise</span>
          </div>
          <div className="ai-reduce__metric">
            <span className="ai-reduce__count ai-reduce__count--high">847</span>
            <span className="ai-reduce__metric-sub">raw findings</span>
          </div>
          <div className="ai-reduce__chip-cloud">
            {incomingChips.map((chip, index) => (
              <span
                key={chip}
                className="ai-reduce__chip"
                style={{ animationDelay: `${index * 0.18}s` }}
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="ai-reduce__bridge" aria-hidden>
          <svg
            className="ai-reduce__bridge-svg"
            viewBox="0 0 80 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <marker
                id="ai-reduce-arrow-red"
                markerWidth="7"
                markerHeight="7"
                refX="6"
                refY="3.5"
                orient="auto"
              >
                <path d="M0 0 L7 3.5 L0 7 Z" fill="#dc2626" />
              </marker>
              <marker
                id="ai-reduce-arrow-amber"
                markerWidth="7"
                markerHeight="7"
                refX="6"
                refY="3.5"
                orient="auto"
              >
                <path d="M0 0 L7 3.5 L0 7 Z" fill="#d97706" />
              </marker>
              <marker
                id="ai-reduce-arrow-sky"
                markerWidth="7"
                markerHeight="7"
                refX="6"
                refY="3.5"
                orient="auto"
              >
                <path d="M0 0 L7 3.5 L0 7 Z" fill="#4fa8d8" />
              </marker>
              <marker
                id="ai-reduce-arrow-green"
                markerWidth="7"
                markerHeight="7"
                refX="6"
                refY="3.5"
                orient="auto"
              >
                <path d="M0 0 L7 3.5 L0 7 Z" fill="#059669" />
              </marker>
              <clipPath id="ai-reduce-cloud-clip">
                <path d="M340,60 C340,45 352,32 368,30 C370,18 380,10 393,10 C402,10 410,14 415,21 C419,12 429,6 441,6 C458,6 472,20 472,37 C472,38 472,39 472,40 C481,43 488,52 488,63 C488,77 477,88 463,88 L358,88 C348,88 340,75 340,63 Z" />
              </clipPath>
            </defs>

            <path
              id="ai-reduce-path-in-top"
              className="ai-reduce__curve ai-reduce__curve--in-top"
              d="M 4 38 C 18 38, 26 44, 40 60"
              markerEnd="url(#ai-reduce-arrow-red)"
              strokeWidth={2}
              strokeLinecap="round"
            />
            <path
              id="ai-reduce-path-in-bottom"
              className="ai-reduce__curve ai-reduce__curve--in-bottom"
              d="M 4 82 C 18 82, 26 76, 40 60"
              markerEnd="url(#ai-reduce-arrow-amber)"
              strokeWidth={2}
              strokeLinecap="round"
            />
            <path
              id="ai-reduce-path-out-top"
              className="ai-reduce__curve ai-reduce__curve--out-top"
              d="M 40 60 C 54 44, 62 38, 76 38"
              markerEnd="url(#ai-reduce-arrow-sky)"
              strokeWidth={2}
              strokeLinecap="round"
            />
            <path
              id="ai-reduce-path-out-bottom"
              className="ai-reduce__curve ai-reduce__curve--out-bottom"
              d="M 40 60 C 54 76, 62 82, 76 82"
              markerEnd="url(#ai-reduce-arrow-green)"
              strokeWidth={2}
              strokeLinecap="round"
            />

            <circle className="ai-reduce__flow-dot ai-reduce__flow-dot--red" r="3">
              <animateMotion
                dur="2.4s"
                repeatCount="indefinite"
                path="M 4 38 C 18 38, 26 44, 40 60"
              />
            </circle>
            <circle className="ai-reduce__flow-dot ai-reduce__flow-dot--amber" r="3">
              <animateMotion
                dur="2.6s"
                repeatCount="indefinite"
                begin="0.3s"
                path="M 4 82 C 18 82, 26 76, 40 60"
              />
            </circle>
            <circle className="ai-reduce__flow-dot ai-reduce__flow-dot--sky" r="3">
              <animateMotion
                dur="2.2s"
                repeatCount="indefinite"
                begin="0.6s"
                path="M 40 60 C 54 44, 62 38, 76 38"
              />
            </circle>
            <circle className="ai-reduce__flow-dot ai-reduce__flow-dot--green" r="3">
              <animateMotion
                dur="2.4s"
                repeatCount="indefinite"
                begin="0.9s"
                path="M 40 60 C 54 76, 62 82, 76 82"
              />
            </circle>

            <circle className="ai-reduce__bridge-node" cx="40" cy="60" r="13" strokeWidth={2} />
            <g
              className="ai-reduce__bridge-logo"
              transform="translate(40 60) scale(0.115) translate(-414 -49)"
            >
              <g clipPath="url(#ai-reduce-cloud-clip)">
                <rect x="330" y="8" width="168" height="9" fill="#8DD4EF" opacity="0.5" />
                <rect x="330" y="19" width="168" height="9" fill="#7BCAE8" opacity="0.6" />
                <rect x="330" y="30" width="168" height="9" fill="#6ABFE2" opacity="0.7" />
                <rect x="330" y="41" width="168" height="9" fill="#59B4DC" opacity="0.8" />
                <rect x="330" y="52" width="168" height="9" fill="#4FAEDB" opacity="0.9" />
                <rect x="330" y="63" width="168" height="9" fill="#48A8D8" opacity="0.95" />
                <rect x="330" y="74" width="168" height="9" fill="#44A4D6" opacity="1" />
                <rect x="330" y="85" width="168" height="9" fill="#3F9FD2" opacity="1" />
              </g>
            </g>
          </svg>
        </div>

        <div className="ai-reduce__stage ai-reduce__stage--out">
          <div className="ai-reduce__stage-head">
            <span className="ai-reduce__stage-label">Your queue</span>
            <span className="ai-reduce__badge ai-reduce__badge--ok">Ranked</span>
          </div>
          <div className="ai-reduce__metric">
            <span className="ai-reduce__count ai-reduce__count--low">12</span>
            <span className="ai-reduce__metric-sub">actions left</span>
          </div>
          <ul className="ai-reduce__queue">
            {prioritizedItems.map((item, index) => (
              <li
                key={item.title}
                className="ai-reduce__queue-item"
                style={{ animationDelay: `${0.8 + index * 0.35}s` }}
              >
                <span className="ai-reduce__queue-score">{item.score}</span>
                <span className="ai-reduce__queue-body">
                  <span className="ai-reduce__queue-title">{item.title}</span>
                  <span className="ai-reduce__queue-meta">{item.meta}</span>
                </span>
                <LucideIcon name="check-circle-2" size={14} className="ai-reduce__queue-check" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ai-reduce__footer">
        <span className="ai-reduce__footer-stat">
          <LucideIcon name="trending-down" size={13} />
          94% noise removed
        </span>
        <span className="ai-reduce__footer-dot" />
        <span className="ai-reduce__footer-stat">Live exploit intel applied</span>
      </div>
    </div>
  );
}
