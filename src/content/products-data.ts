export interface Product {
  slug: string;
  name: string;
  marketingName: string;
  tagline: string;
  description: string;
  capabilities: string[];
  cta: string;
  ctaHref: string;
  accent: "sky" | "navy" | "green" | "amber";
}

export interface SolutionGroup {
  id: string;
  title: string;
  items: { title: string; description: string }[];
}

export const platformBonus = [
  {
    name: "ATHENA Copilot",
    description: "AI security assistant across WAF, AppSec, and DAST",
  },
  {
    name: "ATHENA Command Center",
    description: "Unified global overview dashboard",
  },
];

export const products: Product[] = [
  {
    slug: "shield",
    name: "ATHENA Shield",
    marketingName: "WAF",
    tagline: "Stop attacks before they reach your applications.",
    description:
      "ATHENA Shield is your intelligent Web Application Firewall — built for modern apps, APIs, and multi-domain environments. Monitor traffic, block threats in real time, and investigate incidents without leaving the platform.",
    capabilities: [
      "WAF dashboard with domain-level visibility",
      "Real-time logs and traffic reporting",
      "Incident investigations with threat intelligence (VirusTotal, Shodan, AbuseIPDB, AlienVault, HoneyDB)",
      "AI-powered YAML rule generation",
      "Virtual patching for rapid zero-day response",
      "Bypass log analysis and automated code patching",
      "Advanced access control (IP, path, geo, user-agent blocking & whitelisting)",
      "DoS protection and rate limiting",
      "Crawler & bot detection",
      "Domain management and SSL refresh",
      "ML engine sensitivity controls",
      "Jira & Slack workflow integrations",
    ],
    cta: "Protect your web apps",
    ctaHref: "/contact",
    accent: "sky",
  },
  {
    slug: "codeguard",
    name: "ATHENA CodeGuard",
    marketingName: "SAST / AppSec",
    tagline: "Find vulnerabilities in code — before attackers do.",
    description:
      "ATHENA CodeGuard brings shift-left security into your development workflow. Scan repositories, dependencies, secrets, and infrastructure code from a single AppSec workspace.",
    capabilities: [
      "Automated code review scans",
      "Secrets detection in repositories",
      "Package vulnerability & CVE analysis",
      "IaC misconfiguration scanning",
      "SBOM generation and supply chain visibility",
      "Compliance mapper (framework alignment)",
      "Repository connect/disconnect and scan orchestration",
      "PR-ready remediation workflows",
      "Extension-based scanning for developer tooling",
    ],
    cta: "Secure your codebase",
    ctaHref: "/contact",
    accent: "navy",
  },
  {
    slug: "strike",
    name: "ATHENA Strike",
    marketingName: "DAST",
    tagline: "Test your apps like an attacker — safely and continuously.",
    description:
      "ATHENA Strike delivers dynamic application security testing with live scan terminals, host management, and an AI penetration assistant to help teams prioritize and fix real-world findings.",
    capabilities: [
      "DAST dashboard and vulnerability overview",
      "Host & credential management",
      "Live scan execution with real-time streaming",
      "Scan termination and session control",
      "Issues and findings reports",
      "Severity-based vulnerability review",
      "AI DAST assistant for remediation guidance",
      "Conversation history for pentest workflows",
    ],
    cta: "Run live security tests",
    ctaHref: "/contact",
    accent: "green",
  },
  {
    slug: "api-fortress",
    name: "ATHENA API Fortress",
    marketingName: "API Security",
    tagline: "Discover every API. Test every endpoint. Reduce every risk.",
    description:
      "ATHENA API Fortress gives you complete API visibility — from shadow endpoints to authenticated routes — plus automated security testing to catch misconfigurations and vulnerabilities early.",
    capabilities: [
      "API discovery & inventory",
      "Endpoint classification (sensitive, auth, risk)",
      "Collection-based API grouping",
      "Endpoint detail and sample inspection",
      "Security test catalogue",
      "Automated API test runs",
      "Test results and issue tracking",
      "Tier-based scanning for production APIs",
    ],
    cta: "Harden your APIs",
    ctaHref: "/contact",
    accent: "amber",
  },
];

export const solutionGroups: SolutionGroup[] = [
  {
    id: "runtime",
    title: "Runtime & Edge Protection",
    items: [
      {
        title: "Web Application Firewall (WAF)",
        description:
          "Block OWASP Top 10 and custom attack patterns at the edge",
      },
      {
        title: "DoS & Rate Limiting",
        description: "Protect apps from traffic floods and abuse",
      },
      {
        title: "Bot & Crawler Management",
        description: "Separate good bots from malicious automation",
      },
      {
        title: "Advanced Access Control",
        description: "IP, geo, path, directory, and user-agent policies",
      },
      {
        title: "Domain & SSL Management",
        description: "Multi-domain WAF operations from one console",
      },
    ],
  },
  {
    id: "threat",
    title: "Threat Detection & Response",
    items: [
      {
        title: "Security Log Analytics",
        description: "Centralized WAF logs with export and reporting",
      },
      {
        title: "Incident Investigation",
        description: "Case management, assignment, and status workflows",
      },
      {
        title: "Threat Intelligence Enrichment",
        description: "IP reputation and host intelligence from leading feeds",
      },
      {
        title: "Alerting & Integrations",
        description: "Jira ticketing and Slack notifications",
      },
      {
        title: "AI Rule Generation",
        description: "Convert attack patterns into deployable WAF rules",
      },
    ],
  },
  {
    id: "vuln",
    title: "Vulnerability Management",
    items: [
      {
        title: "Virtual Patching",
        description: "Mitigate zero-days without waiting for code releases",
      },
      {
        title: "Bypass Log Analysis",
        description: "Detect rule bypass attempts from live traffic",
      },
      {
        title: "Code Patching",
        description: "AI-suggested fixes and automated PR creation",
      },
      {
        title: "Unified Findings Dashboard",
        description: "Cross-product vulnerability visibility",
      },
    ],
  },
  {
    id: "devsecops",
    title: "Shift-Left / DevSecOps",
    items: [
      {
        title: "Static Code Review (SAST)",
        description: "Security issues in source code before merge",
      },
      {
        title: "Secrets Scanning",
        description: "Exposed credentials, tokens, and API keys in repos",
      },
      {
        title: "Dependency & CVE Scanning",
        description: "Open-source package vulnerability management",
      },
      {
        title: "IaC Security",
        description: "Misconfigurations in Terraform, CloudFormation, and similar",
      },
      {
        title: "SBOM & Supply Chain Security",
        description: "Software bill of materials and dependency risk",
      },
      {
        title: "Compliance Mapping",
        description: "Align findings to regulatory and industry frameworks",
      },
      {
        title: "Developer Workflow Integration",
        description: "Scan from IDE extensions and CI pipelines",
      },
    ],
  },
  {
    id: "dynamic",
    title: "Dynamic & Offensive Security",
    items: [
      {
        title: "Dynamic Application Testing (DAST)",
        description: "Live scans against running applications",
      },
      {
        title: "Host & Credential Management",
        description: "Organize scan targets across environments",
      },
      {
        title: "Live Penetration Workflows",
        description: "Streaming scan terminals for real-time testing",
      },
      {
        title: "AI Penetration Assistant",
        description: "Guided remediation from DAST findings",
      },
      {
        title: "Vulnerability Reporting",
        description: "Prioritized issues with severity and evidence",
      },
    ],
  },
  {
    id: "api",
    title: "API Security",
    items: [
      {
        title: "API Discovery & Shadow API Detection",
        description: "Find undocumented and forgotten endpoints",
      },
      {
        title: "API Risk Classification",
        description: "Sensitive data, auth gaps, and exposure scoring",
      },
      {
        title: "API Security Testing",
        description: "Automated test runs against your API catalogue",
      },
      {
        title: "API Issue Management",
        description: "Track and remediate API-specific vulnerabilities",
      },
    ],
  },
  {
    id: "platform",
    title: "Platform & Governance",
    items: [
      {
        title: "Unified Security Dashboard",
        description: "Global overview across WAF, AppSec, DAST, and API",
      },
      {
        title: "Role-Based Access Control",
        description: "Granular permissions per module and team",
      },
      {
        title: "User & Invitation Management",
        description: "Onboard teams with role-based access",
      },
      {
        title: "Audit Logs & API Keys",
        description: "Enterprise governance and integration security",
      },
      {
        title: "AI Security Copilot (Chat with Athena)",
        description: "Natural-language help across the platform",
      },
      {
        title: "Multi-tenant Organization Management",
        description: "Platform admin and org onboarding",
      },
    ],
  },
];

export const navSolutionLinks = [
  { label: "Runtime Protection", href: "/solutions#runtime", id: "runtime" },
  { label: "Threat Investigation", href: "/solutions#threat", id: "threat" },
  { label: "DevSecOps & Shift-Left", href: "/solutions#devsecops", id: "devsecops" },
  { label: "Supply Chain Security", href: "/solutions#devsecops", id: "devsecops" },
  { label: "Dynamic Testing", href: "/solutions#dynamic", id: "dynamic" },
  { label: "API Security Posture", href: "/solutions#api", id: "api" },
  { label: "Compliance & Governance", href: "/solutions#platform", id: "platform" },
  { label: "AI-Powered Security Ops", href: "/solutions#platform", id: "platform" },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
