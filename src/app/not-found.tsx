import Link from "next/link";
import { Nav } from "@/components/Nav";
import { ClientEffects } from "@/components/ClientEffects";
import { Home, Mail } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <ClientEffects />
      <Nav />
      <div className="not-found-page">
        <div className="err-code">404</div>
        <h1 className="err-title">Page not found</h1>
        <p className="err-para">
          This page doesn&apos;t exist or may have been moved. Let&apos;s get
          you back on track.
        </p>
        <div className="err-actions">
          <Link href="/" className="btn btn-navy btn-lg">
            <Home width={16} height={16} />
            Back to Home
          </Link>
          <Link href="/contact" className="btn btn-outline btn-lg">
            <Mail width={16} height={16} />
            Contact Support
          </Link>
        </div>
      </div>
    </>
  );
}
