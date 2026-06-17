import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { BlogPageContent } from "@/components/blog/BlogPageContent";
import { metadata as pageMeta } from "@/content/blog";

// import { htmlContent } from "@/content/blog";
// Previous blog listing (featured posts, filters, grid) — restore when ready:
// <PageShell html={htmlContent} layout="main" activeLink={pageMeta.activeLink} />

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description || undefined,
};

export default function BlogPage() {
  return (
    <PageShell layout="main" activeLink={pageMeta.activeLink}>
      <BlogPageContent />
    </PageShell>
  );
}
