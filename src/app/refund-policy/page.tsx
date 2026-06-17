import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { htmlContent, metadata as pageMeta } from "@/content/refund-policy";

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description || undefined,
};

export default function RefundPolicyPage() {
  return (
    <PageShell html={htmlContent} layout="policy" activeLink={null} />
  );
}
