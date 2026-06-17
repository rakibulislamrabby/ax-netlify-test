import type { Metadata } from "next";
import "./globals.css";
import { AgenticBackground } from "@/components/AgenticBackground";

export const metadata: Metadata = {
  title: {
    default: "Athena by Axiler | AI-Native AppSec Platform",
    template: "%s | Axiler",
  },
  description:
    "Athena unifies detection across code, dependencies, runtime, and live traffic — then automatically prioritizes, routes, and verifies fixes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,500;6..72,600;6..72,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Geist+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <AgenticBackground />
        <div className="site-shell">{children}</div>
      </body>
    </html>
  );
}
