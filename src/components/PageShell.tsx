import type { ReactNode } from "react";
import type { ActiveLink } from "@/content/types";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { ClientEffects } from "./ClientEffects";
import { HtmlContent } from "./HtmlContent";

type LayoutType = "main" | "policy" | "minimal";

interface PageShellProps {
  html?: string;
  children?: ReactNode;
  layout?: LayoutType;
  activeLink?: ActiveLink | string | null;
  footerVariant?: "full" | "compact";
}

export function PageShell({
  html,
  children,
  layout = "main",
  activeLink = null,
  footerVariant = "full",
}: PageShellProps) {
  const showChrome = layout === "main" || layout === "policy";

  return (
    <>
      {showChrome && <Nav activeLink={activeLink} />}
      {children ?? (html ? <HtmlContent html={html} /> : null)}
      {showChrome && <Footer variant={footerVariant} />}
      <ClientEffects />
    </>
  );
}
