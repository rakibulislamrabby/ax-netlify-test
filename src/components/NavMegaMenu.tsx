"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, ArrowRight, Network } from "lucide-react";
import type { NavMegaMenu as NavMegaMenuData } from "@/content/nav-menu";

interface NavMegaMenuProps {
  menu: NavMegaMenuData;
}

export function NavMegaMenu({ menu }: NavMegaMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className={`nav-dropdown${open ? " open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="nav-link nav-dropdown-trigger"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {menu.label}
        <ChevronDown size={14} className="nav-dropdown-chevron" aria-hidden="true" />
      </button>

      <div className="nav-mega-bridge" aria-hidden="true" />

      <div
        id={panelId}
        className={`nav-mega-panel nav-mega-panel--${menu.id}`}
        role="menu"
        aria-label={`${menu.label} menu`}
      >
        <div className="nav-mega-accent" aria-hidden="true" />

        <div className="nav-mega-inner">
          <Link
            href={menu.featured.href}
            className="nav-mega-featured"
            role="menuitem"
            onClick={() => setOpen(false)}
          >
            <div className="nav-mega-featured-icon">
              <Network size={22} strokeWidth={1.75} />
            </div>
            <div className="nav-mega-featured-copy">
              <span className="nav-mega-featured-title">{menu.featured.title}</span>
              <span className="nav-mega-featured-sub">{menu.featured.subtitle}</span>
              <span className="nav-mega-featured-cta">
                {menu.featured.cta}
                <ArrowRight size={14} className="nav-mega-cta-arrow" aria-hidden="true" />
              </span>
            </div>
          </Link>

          <div className="nav-mega-columns">
            {menu.columns.map((column) => (
              <div key={column.title} className="nav-mega-col">
                <div className="nav-mega-col-head">
                  {column.href ? (
                    <Link
                      href={column.href}
                      className="nav-mega-col-title-link"
                      onClick={() => setOpen(false)}
                    >
                      <span className="nav-mega-col-title">{column.title}</span>
                    </Link>
                  ) : (
                    <span className="nav-mega-col-title">{column.title}</span>
                  )}
                  {column.subtitle ? (
                    <span className="nav-mega-col-sub">{column.subtitle}</span>
                  ) : null}
                </div>
                <ul className="nav-mega-list">
                  {column.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="nav-mega-link"
                          role="menuitem"
                          onClick={() => setOpen(false)}
                        >
                          <span className="nav-mega-link-icon">
                            <Icon size={14} strokeWidth={1.75} />
                          </span>
                          <span className="nav-mega-link-body">
                            <span className="nav-mega-link-label">{item.label}</span>
                            {item.badge ? (
                              <span className="nav-mega-badge">{item.badge}</span>
                            ) : null}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="nav-mega-footer">
          <span className="nav-mega-footer-text">
            <span className="nav-mega-footer-dot" aria-hidden="true" />
            {menu.footer.text}
          </span>
          <Link
            href={menu.footer.href}
            className="nav-mega-footer-link"
            onClick={() => setOpen(false)}
          >
            {menu.footer.cta}
            <ArrowRight size={14} className="nav-mega-cta-arrow" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
