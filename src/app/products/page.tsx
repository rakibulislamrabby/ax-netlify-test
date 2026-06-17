import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import {
  productsOverviewHtml,
  productsOverviewMeta,
} from "@/content/page-builders";

export const metadata: Metadata = {
  title: productsOverviewMeta.title,
  description: productsOverviewMeta.description,
};

export default function ProductsPage() {
  return (
    <PageShell
      html={productsOverviewHtml}
      layout="main"
      activeLink={productsOverviewMeta.activeLink}
    />
  );
}
