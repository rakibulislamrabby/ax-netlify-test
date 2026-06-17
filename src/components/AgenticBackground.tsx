"use client";

import { usePathname } from "next/navigation";
import "./agentic-background.css";

export function AgenticBackground() {
  const pathname = usePathname();

  if (pathname === "/blog/detail") {
    return null;
  }

  return (
    <div className="agentic-bg" aria-hidden="true">
      <div className="agentic-bg__base" />
      <div className="agentic-bg__orb agentic-bg__orb--sky" />
      <div className="agentic-bg__orb agentic-bg__orb--navy" />
      <div className="agentic-bg__dots" />
      <div className="agentic-bg__mesh" />
      <div className="agentic-bg__wash" />
      <div className="agentic-bg__vignette" />
    </div>
  );
}
