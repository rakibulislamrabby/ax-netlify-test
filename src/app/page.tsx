import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { HomePageContent } from "@/components/home/HomePageContent";
import { metadata as pageMeta } from "@/content/home";
import type { ActiveLink } from "@/content/types";

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description,
};

export default function HomePage() {
  return (
    <PageShell layout="main" activeLink={pageMeta.activeLink as ActiveLink}>
      <HomePageContent />
    </PageShell>
  );
}
