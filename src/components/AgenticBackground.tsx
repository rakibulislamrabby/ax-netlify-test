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
    </div>
  );
}
