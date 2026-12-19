export const SITE_URL = "https://thomascanavan.org";
export const SITE_NAME = "Thomas Canavan";
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export type OgType = "website" | "profile";
export type JsonLdKind = "home" | "about" | "collection" | "webpage";

export type SeoPage = {
  path: string;
  outFile: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  ogType: OgType;
  jsonLd: JsonLdKind;
};

export const seoPages: readonly SeoPage[] = [
  {
    path: "/",
    outFile: "index.html",
    title: "Thomas Canavan",
    description:
      "Public testimony, Montgomery County civic calendar, and community updates from Thomas Canavan.",
    ogImage: `${SITE_URL}/og/home.png`,
    ogImageAlt:
      "Thomas Canavan — public testimony, civic calendar, and community updates in Montgomery County.",
    ogType: "website",
    jsonLd: "home",
  },
  {
    path: "/issues",
    outFile: "issues/index.html",
    title: "Issues & Public Testimony — Thomas Canavan",
    description:
      "On-the-record testimony before the Montgomery County Council, Planning Board, and Maryland General Assembly—with full PDFs and hearing links.",
    ogImage: `${SITE_URL}/og/issues.png`,
    ogImageAlt:
      "Issues and public testimony from Thomas Canavan before Montgomery County and Maryland bodies.",
    ogType: "website",
    jsonLd: "collection",
  },
  {
    path: "/calendar",
    outFile: "calendar/index.html",
    title: "Public Meetings & Civic Calendar — Thomas Canavan",
    description:
      "Upcoming Montgomery County public meetings, community workshops, and civic events—with one-click calendar downloads.",
    ogImage: `${SITE_URL}/og/calendar.png`,
    ogImageAlt:
      "Civic calendar of upcoming Montgomery County public meetings and community workshops.",
    ogType: "website",
    jsonLd: "collection",
  },
  {
    path: "/about",
    outFile: "about/index.html",
    title: "Meet Thomas Canavan",
    description:
      "Olney resident, civic volunteer, First Vice President of the Greater Olney Civic Association, and Montgomery County Recreation and Parks Advisory Board member.",
    ogImage: `${SITE_URL}/og/about.png`,
    ogImageAlt: "Meet Thomas Canavan, Olney resident and civic volunteer.",
    ogType: "profile",
    jsonLd: "about",
  },
  {
    path: "/contact",
    outFile: "contact/index.html",
    title: "Contact — Thomas Canavan",
    description:
      "Get in touch with Thomas Canavan or sign up for occasional updates on Montgomery County public hearings and community meetings.",
    ogImage: `${SITE_URL}/og/contact.png`,
    ogImageAlt:
      "Contact Thomas Canavan or subscribe for hearing and meeting updates.",
    ogType: "website",
    jsonLd: "webpage",
  },
] as const;

export const notFoundSeo = {
  title: "Page not found — Thomas Canavan",
  description: "That page is not on this site.",
} as const;

export function canonicalUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed === "" ? "/" : trimmed;
}

export function getSeoForPath(pathname: string): SeoPage | undefined {
  const path = normalizePath(pathname);
  if (path === "/meet-thomas") {
    return seoPages.find((page) => page.path === "/about");
  }
  return seoPages.find((page) => page.path === path);
}

function personNode() {
  return {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/thomas-canavan.jpg`,
  };
}

function websiteNode() {
  const home = seoPages[0];
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: home.description,
    publisher: { "@id": `${SITE_URL}/#person` },
  };
}

export function buildJsonLd(page: SeoPage): Record<string, unknown> {
  if (page.jsonLd === "home" || page.jsonLd === "about") {
    return {
      "@context": "https://schema.org",
      "@graph": [websiteNode(), personNode()],
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": page.jsonLd === "collection" ? "CollectionPage" : "WebPage",
    name: page.title,
    description: page.description,
    url: canonicalUrl(page.path),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#person` },
  };
}

export function renderSeoHead(page: SeoPage): string {
  const url = canonicalUrl(page.path);
  const jsonLd = JSON.stringify(buildJsonLd(page), null, 2)
    .split("\n")
    .map((line) => `    ${line}`)
    .join("\n");

  return [
    `    <title>${escapeHtml(page.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(page.description)}" />`,
    `    <link rel="canonical" href="${escapeHtml(url)}" />`,
    `    <meta property="og:type" content="${page.ogType}" />`,
    `    <meta property="og:site_name" content="${SITE_NAME}" />`,
    `    <meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `    <meta property="og:url" content="${escapeHtml(url)}" />`,
    `    <meta property="og:image" content="${escapeHtml(page.ogImage)}" />`,
    `    <meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `    <meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `    <meta property="og:image:alt" content="${escapeHtml(page.ogImageAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(page.ogImage)}" />`,
    `    <meta name="twitter:image:alt" content="${escapeHtml(page.ogImageAlt)}" />`,
    `    <script type="application/ld+json">`,
    jsonLd,
    `    </script>`,
  ].join("\n");
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
