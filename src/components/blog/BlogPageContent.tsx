import Link from "next/link";
import { LucideIcon } from "@/components/LucideIcon";
import "./BlogPageContent.css";

export function BlogPageContent() {
  return (
    <div className="blog-page">
      <div className="hero-glow" aria-hidden />
      <div className="blog-page__inner">
        <h1 className="blog-page__title">The Axiler Blog</h1>
        <p className="blog-page__sub">Coming soon</p>
        <div className="blog-page__actions">
          <Link href="/contact" className="btn btn-navy btn-lg">
            <LucideIcon name="calendar" />
            Book a Demo
          </Link>
          <Link href="/feature" className="btn btn-outline btn-lg">
            Explore the platform
            <LucideIcon name="arrow-right" />
          </Link>
        </div>
      </div>
    </div>
  );
}
