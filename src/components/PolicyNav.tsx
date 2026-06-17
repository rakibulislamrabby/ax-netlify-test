import Link from "next/link";
import Image from "next/image";

export function PolicyNav() {
  return (
    <nav className="policy-nav">
      <div className="nav-inner">
        <Link href="/" className="nav-logo">
          <Image
            src="/images/Axiler-Logo-use-light.png"
            alt="Axiler"
            width={1491}
            height={533}
            style={{ height: "30px", width: "auto" }}
          />
          <span className="nav-logo-fallback" style={{ display: "none" }}>
            axiler
          </span>
        </Link>
        <Link href="/" className="policy-home-link">
          ← Home
        </Link>
      </div>
    </nav>
  );
}
