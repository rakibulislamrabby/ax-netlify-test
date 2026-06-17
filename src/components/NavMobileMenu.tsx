"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createIcons, icons } from "lucide";
import { LucideIcon } from "./LucideIcon";
import { navMegaMenus } from "@/content/nav-menu";

type ActiveLink = "feature" | "products" | "solutions" | "pricing" | "about" | "blog" | null;

interface NavMobileMenuProps {
  open: boolean;
  onToggle: () => void;
  onClose: () => void;
  activeLink?: ActiveLink | string | null;
}

export function NavMobileMenu({
  open,
  onToggle,
  onClose,
  activeLink = null,
}: NavMobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    createIcons({ icons });
  }, [open, expanded]);

  useEffect(() => {
    if (!open) {
      setExpanded(null);
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  const linkClass = (key: ActiveLink) =>
    `nav-mobile-link${activeLink === key ? " active" : ""}`;

  const toggleSection = (id: string) => {
    setExpanded((current) => (current === id ? null : id));
  };

  return (
    <>
      <button
        type="button"
        className={`nav-mobile-toggle${open ? " nav-mobile-toggle--open" : ""}`}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="nav-mobile-drawer"
        onClick={onToggle}
      >
        <LucideIcon name={open ? "x" : "menu"} size={22} />
      </button>

      <div
        className={`nav-mobile-backdrop${open ? " is-open" : ""}`}
        aria-hidden={!open}
        onClick={onClose}
      />

      <div
        id="nav-mobile-drawer"
        className={`nav-mobile-drawer${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="nav-mobile-drawer__inner">
          <nav className="nav-mobile-nav" aria-label="Mobile navigation">
            {navMegaMenus.map((menu) => (
              <div key={menu.id} className="nav-mobile-group">
                <button
                  type="button"
                  className={`nav-mobile-accordion${expanded === menu.id ? " is-open" : ""}`}
                  aria-expanded={expanded === menu.id}
                  onClick={() => toggleSection(menu.id)}
                >
                  <span>{menu.label}</span>
                  <LucideIcon name="chevron-down" size={18} />
                </button>
                <div
                  className={`nav-mobile-submenu${expanded === menu.id ? " is-open" : ""}`}
                >
                  <Link
                    href={menu.featured.href}
                    className="nav-mobile-sublink nav-mobile-sublink--featured"
                    onClick={onClose}
                  >
                    {menu.featured.cta}
                  </Link>
                  {menu.columns.map((column) => (
                    <div key={column.title} className="nav-mobile-submenu__col">
                      {column.href ? (
                        <Link
                          href={column.href}
                          className="nav-mobile-sublink nav-mobile-sublink--heading"
                          onClick={onClose}
                        >
                          {column.title}
                        </Link>
                      ) : (
                        <span className="nav-mobile-sublink nav-mobile-sublink--heading">
                          {column.title}
                        </span>
                      )}
                      {column.items.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="nav-mobile-sublink"
                          onClick={onClose}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <Link href="/about-us" className={linkClass("about")} onClick={onClose}>
              About
            </Link>
            <Link href="/blog" className={linkClass("blog")} onClick={onClose}>
              Blog
            </Link>
          </nav>

          <div className="nav-mobile-actions">
            <Link href="/partner" className="btn btn-outline btn-nav-outline" onClick={onClose}>
              Apply as a Partner
            </Link>
            <Link href="/contact" className="btn btn-navy" onClick={onClose}>
              Book a Demo
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
