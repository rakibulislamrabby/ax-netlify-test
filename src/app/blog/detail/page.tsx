import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { htmlContent, metadata as pageMeta } from "@/content/detail-blog";
import "./blog-detail.css";

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description || undefined,
};

export default function BlogDetailPage() {
  return (
    <PageShell
      html={htmlContent}
      layout="main"
      activeLink={pageMeta.activeLink}
      footerVariant="compact"
    />
  );
}
