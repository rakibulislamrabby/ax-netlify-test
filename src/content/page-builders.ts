import type { Product, SolutionGroup } from "./products-data";
import {
  platformBonus,
  products,
  solutionGroups,
} from "./products-data";

function capabilityList(items: string[], limit?: number): string {
  const list = limit ? items.slice(0, limit) : items;
  return list
    .map(
      (item) =>
        `<div class="cap-item"><i data-lucide="check-circle-2" width="16" height="16" class="cap-check"></i><span>${item}</span></div>`,
    )
    .join("");
}

function accentStyle(accent: Product["accent"]): string {
  const map = {
    sky: "var(--sky)",
    navy: "var(--navy)",
    green: "var(--green)",
    amber: "var(--amber)",
  };
  return map[accent];
}

export function buildProductDetailHtml(product: Product): string {
  const color = accentStyle(product.accent);
  return `<section class="page-hero product-hero">
  <div class="page-hero-glow"></div>
  <div class="container fade center">
    <div style="margin-bottom:16px;"><span class="tag">${product.marketingName}</span></div>
    <h1 class="page-title">${product.name}</h1>
    <p class="product-tagline" style="color:${color};">${product.tagline}</p>
    <p class="page-sub">${product.description}</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px;">
      <a href="${product.ctaHref}" class="btn btn-navy btn-lg"><i data-lucide="arrow-right" width="16" height="16"></i>${product.cta}</a>
      <a href="/products" class="btn btn-outline btn-lg">All products</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="section-inner">
    <div class="fade">
      <p class="overline">Key capabilities</p>
      <h2 class="section-title" style="font-size:clamp(28px,4vw,44px);">Everything you need in one module</h2>
    </div>
    <div class="cap-grid fade">${capabilityList(product.capabilities)}</div>
  </div>
</section>

<section class="section bg-tint">
  <div class="section-inner">
    <div class="platform-bonus fade">
      <p class="overline center">Platform</p>
      <h2 class="section-title center" style="font-size:clamp(26px,3.5vw,38px);">Works with the full ATHENA suite</h2>
      <div class="platform-bonus-grid">
        ${platformBonus
          .map(
            (item) =>
              `<div class="platform-bonus-card"><div class="platform-bonus-name">${item.name}</div><p class="platform-bonus-desc">${item.description}</p></div>`,
          )
          .join("")}
      </div>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0;">
  <div class="section-inner">
    <div class="cta-box fade">
      <div class="cta-grid-overlay"></div>
      <div class="cta-glow"></div>
      <h2 class="cta-title">Ready to deploy<br><span class="cta-title-em">${product.name}?</span></h2>
      <p class="cta-sub">See ${product.name} in action with a live demo tailored to your stack.</p>
      <div class="cta-actions">
        <a href="/contact" class="btn btn-white btn-lg"><i data-lucide="calendar" width="16" height="16"></i>Book a Demo</a>
      </div>
    </div>
  </div>
</section>`;
}

export function buildProductsOverviewHtml(): string {
  const cards = products
    .map((product) => {
      const color = accentStyle(product.accent);
      return `<a href="/products/${product.slug}" class="product-card fade">
        <div class="product-card-top">
          <span class="product-card-badge">${product.marketingName}</span>
          <h3 class="product-card-name">${product.name}</h3>
          <p class="product-card-tagline" style="color:${color};">${product.tagline}</p>
        </div>
        <p class="product-card-desc">${product.description}</p>
        <div class="product-card-caps">${capabilityList(product.capabilities, 4)}</div>
        <span class="product-card-cta">${product.cta} <i data-lucide="arrow-right" width="14" height="14"></i></span>
      </a>`;
    })
    .join("");

  return `<section class="page-hero">
  <div class="page-hero-glow"></div>
  <div class="container fade center">
    <div style="margin-bottom:16px;"><span class="tag">Products</span></div>
    <h1 class="page-title">The ATHENA security suite</h1>
    <p class="page-sub">Four specialized modules — WAF, AppSec, DAST, and API security — unified under one platform with AI at the core.</p>
  </div>
</section>

<section class="section" style="padding-top:0;">
  <div class="section-inner">
    <div class="products-grid">${cards}</div>
    <div class="platform-bonus fade" style="margin-top:64px;">
      <p class="overline center">Platform</p>
      <div class="platform-bonus-grid">
        ${platformBonus
          .map(
            (item) =>
              `<div class="platform-bonus-card"><div class="platform-bonus-name">${item.name}</div><p class="platform-bonus-desc">${item.description}</p></div>`,
          )
          .join("")}
      </div>
    </div>
  </div>
</section>

<section class="section bg-tint" style="padding-top:0;">
  <div class="section-inner">
    <div class="cta-box fade">
      <div class="cta-grid-overlay"></div>
      <div class="cta-glow"></div>
      <h2 class="cta-title">One platform.<br><span class="cta-title-em">Complete coverage.</span></h2>
      <p class="cta-sub">From edge protection to code scanning to live penetration testing — ATHENA closes the loop.</p>
      <div class="cta-actions">
        <a href="/contact" class="btn btn-white btn-lg"><i data-lucide="calendar" width="16" height="16"></i>Book a Demo</a>
        <a href="/solutions" class="btn btn-white-ghost btn-lg">Explore solutions <i data-lucide="arrow-right" width="16" height="16"></i></a>
      </div>
    </div>
  </div>
</section>`;
}

function solutionSection(group: SolutionGroup): string {
  return `<div class="solution-group fade" id="${group.id}">
    <div class="solution-group-head">
      <h2 class="solution-group-title">${group.title}</h2>
    </div>
    <div class="solution-items">
      ${group.items
        .map(
          (item) =>
            `<div class="solution-item"><div class="solution-item-icon"><i data-lucide="shield-check" width="16" height="16"></i></div><div><div class="solution-item-title">${item.title}</div><p class="solution-item-desc">${item.description}</p></div></div>`,
        )
        .join("")}
    </div>
  </div>`;
}

export function buildSolutionsPageHtml(): string {
  return `<section class="page-hero">
  <div class="page-hero-glow"></div>
  <div class="container fade center">
    <div style="margin-bottom:16px;"><span class="tag">Solutions</span></div>
    <h1 class="page-title">Security solutions for every stage of your application lifecycle</h1>
    <p class="page-sub">From code commit to production traffic, ATHENA helps you prevent, detect, investigate, and fix — in one platform.</p>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:8px;">
      <a href="/products" class="btn btn-outline btn-lg">View products</a>
      <a href="/contact" class="btn btn-navy btn-lg"><i data-lucide="calendar" width="16" height="16"></i>Book a Demo</a>
    </div>
  </div>
</section>

<section class="section" style="padding-top:0;">
  <div class="section-inner solutions-wrap">
    ${solutionGroups.map(solutionSection).join("")}
  </div>
</section>

<section class="section bg-tint" style="padding-top:0;">
  <div class="section-inner">
    <div class="cta-box fade">
      <div class="cta-grid-overlay"></div>
      <div class="cta-glow"></div>
      <h2 class="cta-title">Find the right solution<br><span class="cta-title-em">for your team</span></h2>
      <p class="cta-sub">Talk to our team about mapping ATHENA to your security program.</p>
      <div class="cta-actions">
        <a href="/contact" class="btn btn-white btn-lg"><i data-lucide="calendar" width="16" height="16"></i>Book a Demo</a>
      </div>
    </div>
  </div>
</section>`;
}

export const productsOverviewMeta = {
  title: "Products | ATHENA by Axiler",
  description:
    "ATHENA Shield, CodeGuard, Strike, and API Fortress — unified application security from edge to code.",
  layout: "main" as const,
  activeLink: "products" as const,
};

export const solutionsMeta = {
  title: "Solutions | ATHENA by Axiler",
  description:
    "Security solutions for every stage of your application lifecycle — from runtime protection to DevSecOps and API security.",
  layout: "main" as const,
  activeLink: "solutions" as const,
};

export function getProductPageMeta(product: Product) {
  return {
    title: `${product.name} | ATHENA by Axiler`,
    description: product.description,
    layout: "main" as const,
    activeLink: "products" as const,
  };
}

export const productsOverviewHtml = buildProductsOverviewHtml();
export const solutionsPageHtml = buildSolutionsPageHtml();
