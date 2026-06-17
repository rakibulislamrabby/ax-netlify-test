import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { htmlContent, metadata as pageMeta } from "@/content/feature";

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description || undefined,
};

export default function FeaturePage() {
  return (
    <PageShell
      html={htmlContent}
      layout="main"
      activeLink={pageMeta.activeLink}
    />
  );
}
