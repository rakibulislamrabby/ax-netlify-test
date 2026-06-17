import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Code2,
  Globe,
  LayoutDashboard,
  Radar,
  Shield,
  ShieldCheck,
  Target,
  Wifi,
} from "lucide-react";
import {
  platformBonus,
  products,
} from "./products-data";

export interface NavMenuItem {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavMenuColumn {
  title: string;
  subtitle?: string;
  href?: string;
  items: NavMenuItem[];
}

export interface NavMegaMenu {
  id: "products" | "solutions";
  label: string;
  featured: {
    title: string;
    subtitle: string;
    href: string;
    cta: string;
  };
  columns: NavMenuColumn[];
  footer: {
    text: string;
    href: string;
    cta: string;
  };
}

const productNavItems: Record<
  string,
  { label: string; icon: LucideIcon }[]
> = {
  shield: [
    { label: "Domain-level WAF dashboard", icon: ShieldCheck },
    { label: "Real-time traffic logs", icon: Radar },
    { label: "Threat intel investigations", icon: Shield },
    { label: "AI YAML rule generation", icon: BrainCircuit },
  ],
  codeguard: [
    { label: "Automated code review scans", icon: Code2 },
    { label: "Secrets detection in repos", icon: Shield },
    { label: "Package & CVE analysis", icon: ShieldCheck },
    { label: "IaC misconfiguration scans", icon: Globe },
  ],
  strike: [
    { label: "DAST vulnerability dashboard", icon: Target },
    { label: "Live scan terminal", icon: Radar },
    { label: "Host & credential management", icon: LayoutDashboard },
    { label: "AI pentest assistant", icon: BrainCircuit },
  ],
  "api-fortress": [
    { label: "API discovery & inventory", icon: Wifi },
    { label: "Endpoint risk classification", icon: ShieldCheck },
    { label: "Automated API test runs", icon: Target },
    { label: "Test results & issue tracking", icon: LayoutDashboard },
  ],
};

const solutionNavItems = [
  { label: "Runtime protection", href: "/solutions#runtime", id: "runtime", icon: Shield },
  { label: "Threat investigation", href: "/solutions#threat", id: "threat", icon: Radar },
  { label: "DevSecOps & shift-left", href: "/solutions#devsecops", id: "devsecops", icon: Code2 },
  { label: "Supply chain security", href: "/solutions#devsecops", id: "devsecops", icon: ShieldCheck },
  { label: "Dynamic testing", href: "/solutions#dynamic", id: "dynamic", icon: Target },
  { label: "API security posture", href: "/solutions#api", id: "api", icon: Wifi },
  { label: "Compliance & governance", href: "/solutions#platform", id: "platform", icon: LayoutDashboard },
  { label: "AI security operations", href: "/solutions#platform", id: "platform", icon: BrainCircuit, badge: "AI" },
];

export const productsMenu: NavMegaMenu = {
  id: "products",
  label: "Products",
  featured: {
    title: platformBonus[1].name,
    subtitle: "Unified overview across all modules",
    href: "/products",
    cta: "Explore all products",
  },
  columns: products.map((product) => ({
    title: product.name,
    subtitle: product.marketingName,
    href: `/products/${product.slug}`,
    items: (productNavItems[product.slug] ?? []).map((item) => ({
      label: item.label,
      href: `/products/${product.slug}`,
      icon: item.icon,
    })),
  })),
  footer: {
    text: "ATHENA Copilot — AI assistant across WAF, AppSec, and DAST.",
    href: "/products",
    cta: "Meet ATHENA Copilot",
  },
};

const solutionNavGroups = [
  { title: "Protect & respond", items: solutionNavItems.slice(0, 2) },
  { title: "Build secure", items: solutionNavItems.slice(2, 4) },
  { title: "Test & govern", items: solutionNavItems.slice(4) },
];

export const solutionsMenu: NavMegaMenu = {
  id: "solutions",
  label: "Solutions",
  featured: {
    title: "Full lifecycle security",
    subtitle: "Prevent, detect, investigate, and fix",
    href: "/solutions",
    cta: "View all solutions",
  },
  columns: solutionNavGroups.map((group) => ({
    title: group.title,
    items: group.items.map((item) => ({
      label: item.label,
      href: item.href,
      icon: item.icon,
      badge: "badge" in item ? item.badge : undefined,
    })),
  })),
  footer: {
    text: "Solutions for every stage of your application lifecycle.",
    href: "/contact",
    cta: "Book a demo",
  },
};

export const navMegaMenus = [productsMenu, solutionsMenu];
