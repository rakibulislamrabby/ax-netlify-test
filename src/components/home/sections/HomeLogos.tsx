import { LucideIcon } from "@/components/LucideIcon";
import "./HomeLogos.css";

const items = [
  { icon: "github", label: "GitHub Actions" },
  { icon: "terminal", label: "Semgrep" },
  { icon: "shield", label: "Checkmarx" },
  { icon: "package", label: "Snyk" },
  { icon: "cloud", label: "AWS Sec Hub" },
  { icon: "layers", label: "Datadog" },
  { icon: "activity", label: "Splunk" },
  { icon: "lock", label: "CrowdStrike" },
  { icon: "box", label: "SonarQube" },
  { icon: "git-branch", label: "GitLab CI" },
];

export function HomeLogos() {
  const track = [...items, ...items];

  return (
    <div className="logos">
      <p className="logos-label">Works with your existing tools</p>
      <div className="logos-track">
        {track.map((item, i) => (
          <span key={`${item.label}-${i}`} className="logos-item">
            <LucideIcon name={item.icon} size={15} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}
