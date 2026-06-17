"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NavMegaMenu } from "./NavMegaMenu";
import { NavMobileMenu } from "./NavMobileMenu";
import { navMegaMenus } from "@/content/nav-menu";
import "./Nav.css";

type ActiveLink = "feature" | "products" | "solutions" | "pricing" | "about" | "blog" | null;

interface NavProps {
  activeLink?: ActiveLink | string | null;
}

export function Nav({ activeLink = null }: NavProps) {
  const [stuck, setStuck] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setStuck(window.scrollY > 64);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (stuck) setMobileOpen(false);
  }, [stuck]);

  const linkClass = (key: ActiveLink) =>
    `nav-link${activeLink === key ? " active" : ""}`;

  const navLinks = (
    <>
      {navMegaMenus.map((menu) => (
        <NavMegaMenu key={menu.id} menu={menu} />
      ))}
      <Link href="/about-us" className={linkClass("about")}>
        About
      </Link>
      <Link href="/blog" className={linkClass("blog")}>
        Blog
      </Link>
    </>
  );

  return (
    <nav className={`nav${stuck ? " nav--stuck" : ""}${mobileOpen ? " nav--mobile-open" : ""}`} id="nav">
      <div className="nav-shell">
        <Link
          href="/"
          className="nav-logo nav-logo--outside"
          aria-hidden={stuck}
          tabIndex={stuck ? -1 : undefined}
        >
          <Image
            src="/images/Axiler-Logo-use-light.png"
            alt="Axiler"
            width={1491}
            height={533}
            priority
            style={{ height: "34px", width: "auto" }}
          />
          <span className="nav-logo-fallback" style={{ display: "none" }}>
            axiler
          </span>
        </Link>

        <div className="nav-pill nav-pill--desktop">
          <div className="nav-links">{navLinks}</div>
          <div className="nav-actions nav-actions--in-pill">
            <Link href="/partner" className="nav-link">
              Partner
            </Link>
            <Link href="/contact" className="btn-nav-cta">
              Book a Demo
            </Link>
          </div>
        </div>

        <div
          className="nav-actions nav-actions--outside nav-actions--desktop"
          aria-hidden={stuck}
        >
          <Link href="/partner" className="btn btn-outline btn-nav-outline">
            Apply as a Partner
          </Link>
          <Link href="/contact" className="btn btn-navy">
            Book a Demo
          </Link>
        </div>

        <NavMobileMenu
          open={mobileOpen}
          onToggle={() => setMobileOpen((value) => !value)}
          onClose={() => setMobileOpen(false)}
          activeLink={activeLink}
        />
      </div>
    </nav>
  );
}
