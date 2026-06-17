import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { TermsAndConditionsContent } from "@/components/legal/TermsAndConditionsContent";

export const metadata: Metadata = {
  title: "Terms and Conditions | Athena by Axiler",
  description:
    "Terms and Conditions governing your use of Axiler services, including Athena.",
};

export default function TermsPage() {
  return (
    <PageShell layout="main">
      <TermsAndConditionsContent />
    </PageShell>
  );
}
