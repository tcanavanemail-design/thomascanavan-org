import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_NAME,
  buildJsonLd,
  canonicalUrl,
  getSeoForPath,
  notFoundSeo,
  seoPages,
  type SeoPage,
} from "../data/seo";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertCanonical(href: string | null) {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!href) {
    element?.remove();
    return;
  }
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

function upsertJsonLd(data: Record<string, unknown> | null) {
  const existing = document.head.querySelector(
    'script[type="application/ld+json"][data-seo="page"]',
  );
  if (!data) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement("script");
  script.setAttribute("type", "application/ld+json");
  script.setAttribute("data-seo", "page");
  script.textContent = JSON.stringify(data);
  if (!existing) document.head.appendChild(script);
}

function applyPage(page: SeoPage) {
  const url = canonicalUrl(page.path);
  document.title = page.title;
  upsertMeta("name", "description", page.description);
  upsertMeta("name", "robots", "index,follow");
  upsertCanonical(url);
  upsertMeta("property", "og:type", page.ogType);
  upsertMeta("property", "og:site_name", SITE_NAME);
  upsertMeta("property", "og:title", page.title);
  upsertMeta("property", "og:description", page.description);
  upsertMeta("property", "og:url", url);
  upsertMeta("property", "og:image", page.ogImage);
  upsertMeta("property", "og:image:width", String(OG_IMAGE_WIDTH));
  upsertMeta("property", "og:image:height", String(OG_IMAGE_HEIGHT));
  upsertMeta("property", "og:image:alt", page.ogImageAlt);
  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", page.title);
  upsertMeta("name", "twitter:description", page.description);
  upsertMeta("name", "twitter:image", page.ogImage);
  upsertMeta("name", "twitter:image:alt", page.ogImageAlt);
  upsertJsonLd(buildJsonLd(page));
}

function applyNotFound() {
  const home = seoPages[0];
  document.title = notFoundSeo.title;
  upsertMeta("name", "description", notFoundSeo.description);
  upsertMeta("name", "robots", "noindex,follow");
  upsertCanonical(null);
  upsertMeta("property", "og:type", "website");
  upsertMeta("property", "og:site_name", SITE_NAME);
  upsertMeta("property", "og:title", notFoundSeo.title);
  upsertMeta("property", "og:description", notFoundSeo.description);
  upsertMeta("property", "og:image", home.ogImage);
  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", notFoundSeo.title);
  upsertMeta("name", "twitter:description", notFoundSeo.description);
  upsertMeta("name", "twitter:image", home.ogImage);
  upsertJsonLd(null);
}

export function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = getSeoForPath(pathname);
    if (page) applyPage(page);
    else applyNotFound();
  }, [pathname]);
}
