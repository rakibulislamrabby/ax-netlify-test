"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { createIcons, icons } from "lucide";

declare global {
  interface Window {
    toggleBilling?: () => void;
  }
}

function resetFadeElements() {
  document.querySelectorAll(".fade").forEach((el) => {
    const node = el as HTMLElement;
    node.classList.remove("is-visible");
    node.style.opacity = "";
    node.style.transform = "";
    node.style.transition = "";
  });
}

function initFadeReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0, rootMargin: "0px 0px -40px 0px" },
  );

  document.querySelectorAll(".fade").forEach((el) => {
    const node = el as HTMLElement;

    // Hero is above the fold — always visible (CSS + class, no inline styles)
    if (node.closest(".hero")) {
      node.classList.add("is-visible");
      return;
    }

    node.classList.remove("is-visible");

    const rect = node.getBoundingClientRect();
    const inView =
      rect.top < window.innerHeight * 0.92 &&
      rect.bottom > window.innerHeight * 0.08;

    if (inView) {
      node.classList.add("is-visible");
    } else {
      observer.observe(node);
    }
  });

  return observer;
}

export function ClientEffects() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    resetFadeElements();

    let observer = initFadeReveal();

    const retryId = window.setTimeout(() => {
      observer.disconnect();
      resetFadeElements();
      observer = initFadeReveal();
      createIcons({ icons });
    }, 120);

    return () => {
      window.clearTimeout(retryId);
      observer.disconnect();
      resetFadeElements();
    };
  }, [pathname]);

  useEffect(() => {
    createIcons({ icons });

    const nav = document.getElementById("nav");
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        nav?.classList.toggle("stuck", window.scrollY > 10);
        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let annual = false;
    window.toggleBilling = () => {
      annual = !annual;
      document.getElementById("billing-tog")?.classList.toggle("on", annual);
      const lblM = document.getElementById("lbl-m");
      const lblA = document.getElementById("lbl-a");
      const pPro = document.getElementById("p-pro");
      if (lblM) {
        lblM.style.cssText = annual
          ? "color:var(--text-2)"
          : "font-weight:600;color:var(--navy)";
      }
      if (lblA) {
        lblA.style.cssText = annual
          ? "font-weight:600;color:var(--navy)"
          : "color:var(--text-2)";
      }
      if (pPro) {
        pPro.textContent = `$${annual ? 239 : 299}`;
      }
    };

    return () => {
      window.removeEventListener("scroll", onScroll);
      delete window.toggleBilling;
    };
  }, [pathname]);

  return null;
}
