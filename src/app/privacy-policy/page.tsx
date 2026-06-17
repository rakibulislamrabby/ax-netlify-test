import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { PrivacyPolicyContent } from "@/components/legal/PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Athena by Axiler",
  description:
    "How Axiler collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <PageShell layout="main">
      <PrivacyPolicyContent />
    </PageShell>
  );
}
