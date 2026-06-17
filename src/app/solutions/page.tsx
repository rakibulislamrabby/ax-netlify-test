import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import {
  solutionsMeta,
  solutionsPageHtml,
} from "@/content/page-builders";

export const metadata: Metadata = {
  title: solutionsMeta.title,
  description: solutionsMeta.description,
};

export default function SolutionsPage() {
  return (
    <PageShell
      html={solutionsPageHtml}
      layout="main"
      activeLink={solutionsMeta.activeLink}
    />
  );
}
