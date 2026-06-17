import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PartnerPageContent } from "@/components/PartnerPageContent";
import { metadata as pageMeta } from "@/content/partner";

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description || undefined,
};

export default function PartnerPage() {
  return (
    <PageShell layout="main" activeLink={pageMeta.activeLink} footerVariant="compact">
      <PartnerPageContent />
    </PageShell>
  );
}
