import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import {
  buildProductDetailHtml,
  getProductPageMeta,
} from "@/content/page-builders";
import { getProduct, products } from "@/content/products-data";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product Not Found" };
  const meta = getProductPageMeta(product);
  return { title: meta.title, description: meta.description };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const meta = getProductPageMeta(product);

  return (
    <PageShell
      html={buildProductDetailHtml(product)}
      layout="main"
      activeLink={meta.activeLink}
    />
  );
}
