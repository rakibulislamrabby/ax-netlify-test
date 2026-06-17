import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { TryDemoContent } from "@/components/TryDemoContent";
import { metadata as pageMeta } from "@/content/contact";

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description || undefined,
};

export default function ContactPage() {
  return (
    <PageShell layout="main" activeLink={pageMeta.activeLink} footerVariant="compact">
      <TryDemoContent />
    </PageShell>
  );
}
