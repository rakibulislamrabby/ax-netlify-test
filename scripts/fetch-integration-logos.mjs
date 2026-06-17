import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.join(__dirname, "../public/assets/integration-tools");

const CLIENT_ID = process.env.BRANDFETCH_CLIENT_ID;
const API_KEY = process.env.BRANDFETCH_API_KEY;

const BRANDS = [
  { name: "Semgrep", slug: "semgrep", domain: "semgrep.dev" },
  { name: "Snyk", slug: "snyk", domain: "snyk.io" },
  { name: "Socket", slug: "socket", domain: "socket.dev" },
  { name: "SonarQube", slug: "sonarqube", domain: "sonarsource.com" },
  { name: "Aikido", slug: "aikido", domain: "aikido.dev" },
  { name: "Cloudflare", slug: "cloudflare", domain: "cloudflare.com" },
  { name: "Wiz", slug: "wiz", domain: "wiz.io" },
  { name: "Corgea", slug: "corgea", domain: "corgea.com" },
  { name: "GitHub", slug: "github", domain: "github.com" },
  { name: "GitLab", slug: "gitlab", domain: "gitlab.com" },
  { name: "AWS", slug: "aws", domain: "aws.amazon.com" },
  { name: "GCP", slug: "gcp", domain: "cloud.google.com" },
  { name: "Azure", slug: "azure", domain: "azure.microsoft.com" },
  { name: "Slack", slug: "slack", domain: "slack.com" },
  { name: "Atlassian", slug: "atlassian", domain: "atlassian.com" },
  { name: "Monday.com", slug: "monday", domain: "monday.com" },
  { name: "Notion", slug: "notion", domain: "notion.so" },
];

const SIMPLE_ICONS = {
  snyk: "snyk",
  cloudflare: "cloudflare",
  github: "github",
  gitlab: "gitlab",
  gcp: "googlecloud",
  sonarqube: "sonar",
  socket: "socket",
  notion: "notion",
};

const STATIC_LOGOS = {
  aws: {
    url: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
    source: "wikimedia:Amazon_Web_Services_Logo",
  },
  slack: {
    url: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg",
    source: "wikimedia:Slack_icon_2019",
  },
  atlassian: {
    url: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Atlassian-logo.svg",
    source: "wikimedia:Atlassian-logo",
  },
  monday: {
    url: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Monday_logo.svg",
    source: "wikimedia:Monday_logo",
  },
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const TYPE_PRIORITY = ["logo", "symbol", "icon", "other"];
const FORMAT_PRIORITY = ["svg", "png", "webp", "jpeg"];

function isTransparent(format) {
  return format.background === "transparent" || format.background == null;
}

function isSquareish(format) {
  if (!format.width || !format.height) return true;
  const ratio = format.width / format.height;
  return ratio >= 0.75 && ratio <= 1.33;
}

function aspectPenalty(format) {
  if (!format.width || !format.height) return 0;
  const ratio = format.width / format.height;
  if (ratio > 3.5 || ratio < 0.28) return 40;
  if (ratio > 2.5 || ratio < 0.4) return 20;
  return 0;
}

function pickLogoFormat(logos) {
  const candidates = [];

  for (const logo of logos) {
    for (const format of logo.formats ?? []) {
      if (!format.src) continue;

      const typeRank = TYPE_PRIORITY.indexOf(logo.type);
      if (typeRank === -1) continue;

      const formatRank = FORMAT_PRIORITY.indexOf(format.format);
      if (formatRank === -1) continue;

      let score = typeRank * 100 + formatRank * 10;
      if (isTransparent(format)) score -= 30;
      if (isSquareish(format)) score -= 8;
      score += aspectPenalty(format);
      if (format.format === "jpeg") score += 5;

      candidates.push({
        src: format.src,
        format: format.format,
        type: logo.type,
        score,
        width: format.width,
        height: format.height,
      });
    }
  }

  candidates.sort((a, b) => a.score - b.score);
  return candidates[0] ?? null;
}

async function fetchBrand(domain) {
  const response = await fetch(
    `https://api.brandfetch.io/v2/brands/domain/${domain}`,
    {
      headers: { Authorization: `Bearer ${API_KEY}` },
    },
  );

  if (!response.ok) {
    throw new Error(`Brand API ${response.status} for ${domain}`);
  }

  return response.json();
}

async function fetchLogoCdn(domain) {
  const url = `https://cdn.brandfetch.io/domain/${domain}/w/96/h/96/type/icon?c=${CLIENT_ID}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Logo CDN ${response.status} for ${domain}`);
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.startsWith("image/")) {
    throw new Error(`Logo CDN returned ${contentType} for ${domain}`);
  }

  const format = contentType.includes("svg")
    ? "svg"
    : contentType.includes("webp")
      ? "webp"
      : contentType.includes("jpeg")
        ? "jpeg"
        : "png";

  return {
    buffer: Buffer.from(await response.arrayBuffer()),
    format,
    source: "cdn",
  };
}

async function downloadAsset(src) {
  const response = await fetch(src);
  if (!response.ok) {
    throw new Error(`Asset download ${response.status} for ${src}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

async function fetchSimpleIcon(slug) {
  const response = await fetch(`https://cdn.simpleicons.org/${slug}`);
  if (!response.ok) {
    throw new Error(`Simple Icons ${response.status} for ${slug}`);
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("svg")) {
    throw new Error(`Simple Icons returned ${contentType} for ${slug}`);
  }

  return {
    buffer: Buffer.from(await response.arrayBuffer()),
    format: "svg",
    source: `simpleicons:${slug}`,
  };
}

async function fetchBrandLogo(brand) {
  const staticLogo = STATIC_LOGOS[brand.slug];
  if (staticLogo) {
    try {
      const buffer = await downloadAsset(staticLogo.url);
      return { buffer, format: "svg", source: staticLogo.source };
    } catch (error) {
      console.warn(`Static logo failed for ${brand.name}: ${error.message}`);
    }
  }

  const simpleIconSlug = SIMPLE_ICONS[brand.slug];
  if (simpleIconSlug) {
    try {
      return await fetchSimpleIcon(simpleIconSlug);
    } catch (error) {
      console.warn(`Simple Icons failed for ${brand.name}: ${error.message}`);
    }
  }

  if (API_KEY) {
    try {
      const data = await fetchBrand(brand.domain);
      const picked = pickLogoFormat(data.logos ?? []);
      if (picked) {
        return {
          buffer: await downloadAsset(picked.src),
          format: picked.format,
          source: `brand-api:${picked.type}`,
        };
      }
    } catch (error) {
      console.warn(`Brand API failed for ${brand.name}: ${error.message}`);
    }
  }

  if (!CLIENT_ID) {
    throw new Error("Missing BRANDFETCH_CLIENT_ID for CDN fallback");
  }

  return fetchLogoCdn(brand.domain);
}

async function main() {
  if (!API_KEY && !CLIENT_ID) {
    throw new Error(
      "Set BRANDFETCH_API_KEY and/or BRANDFETCH_CLIENT_ID in the environment.",
    );
  }

  await mkdir(OUT_DIR, { recursive: true });

  const manifest = [];

  for (const brand of BRANDS) {
    const { buffer, format, source } = await fetchBrandLogo(brand);
    const filename = `${brand.slug}.${format}`;
    const filepath = path.join(OUT_DIR, filename);

    await writeFile(filepath, buffer);
    manifest.push({ name: brand.name, file: filename, source });
    console.log(`Saved ${filename} (${source})`);
    await sleep(400);
  }

  await writeFile(
    path.join(OUT_DIR, "manifest.json"),
    JSON.stringify(manifest, null, 2),
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
