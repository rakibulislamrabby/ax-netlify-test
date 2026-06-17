import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { AboutUsPageContent } from "@/components/about/AboutUsPageContent";
import { metadata as pageMeta } from "@/content/about-us";

// import { htmlContent } from "@/content/about-us";
// Previous HTML-based about page — restore when needed:
// <PageShell html={htmlContent} layout="main" activeLink={pageMeta.activeLink} />

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description || undefined,
};

export default function AboutUsPage() {
  return (
    <PageShell layout="main" activeLink={pageMeta.activeLink}>
      <AboutUsPageContent />
    </PageShell>
  );
}
