import { createContext, useContext, useEffect } from "react";

export const SITE_URL = "https://garvata.com";
export const SITE_NAME = "Garvata Labs";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/garvata-labs-og.png`;
export const DEFAULT_OG_IMAGE_ALT = "Garvata Labs logo and wordmark";

export const pageTitle = (pageName: string) => `${pageName} | ${SITE_NAME}`;

export type JsonLdObject = Record<string, unknown>;

export type PageMetaOptions = {
  /** Open Graph object type; defaults to "website" */
  type?: "website" | "article";
  /** Absolute or root-relative social preview image */
  image?: string;
  imageAlt?: string;
  /** Robots directive; defaults to "index, follow" */
  robots?: string;
  /** Whether to emit canonical and og:url tags; defaults to true */
  canonical?: boolean;
  /** Route-specific JSON-LD structured data block(s) */
  jsonLd?: JsonLdObject | JsonLdObject[];
};

export type CollectedHead = {
  title: string;
  description: string;
  url: string;
  type: "website" | "article";
  image: string;
  imageAlt: string;
  robots: string;
  canonical: boolean;
  jsonLd: JsonLdObject[];
};

export const HeadContext = createContext<{ current: CollectedHead | null } | null>(
  null,
);

const toAbsoluteUrl = (urlOrPath: string) =>
  /^https?:\/\//.test(urlOrPath)
    ? urlOrPath
    : `${SITE_URL}${urlOrPath.startsWith("/") ? "" : "/"}${urlOrPath}`;

export const breadcrumbJsonLd = (
  items: { name: string; path: string }[],
): JsonLdObject => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

const titleTags = ['meta[property="og:title"]', 'meta[name="twitter:title"]'];
const descriptionTags = [
  'meta[name="description"]',
  'meta[property="og:description"]',
  'meta[name="twitter:description"]',
];
const imageTags = ['meta[property="og:image"]', 'meta[name="twitter:image"]'];
const imageAltTags = [
  'meta[property="og:image:alt"]',
  'meta[name="twitter:image:alt"]',
];

// Sets the document title, description, canonical URL, robots directive,
// Open Graph / Twitter tags and route-specific JSON-LD for both build-time
// SSR prerendering and client-side navigation.
export function usePageMeta(
  pageName: string,
  description: string,
  path: string,
  options: PageMetaOptions = {},
) {
  const headCollector = useContext(HeadContext);
  const title = pageTitle(pageName);
  const url = `${SITE_URL}${path}`;
  const type = options.type ?? "website";
  const image = options.image ? toAbsoluteUrl(options.image) : DEFAULT_OG_IMAGE;
  const imageAlt = options.imageAlt ?? DEFAULT_OG_IMAGE_ALT;
  const robots = options.robots ?? "index, follow";
  const canonical = options.canonical ?? true;
  const jsonLdList = options.jsonLd
    ? Array.isArray(options.jsonLd)
      ? options.jsonLd
      : [options.jsonLd]
    : [];

  if (headCollector) {
    headCollector.current = {
      title,
      description,
      url,
      type,
      image,
      imageAlt,
      robots,
      canonical,
      jsonLd: jsonLdList,
    };
  }

  const serializedJsonLd =
    jsonLdList.length === 0
      ? ""
      : JSON.stringify(jsonLdList.length === 1 ? jsonLdList[0] : jsonLdList);

  useEffect(() => {
    const updates: [Element, string, string][] = [];
    const created: Element[] = [];

    const setAttr = (selector: string, attribute: string, value: string) => {
      const el = document.querySelector(selector);
      if (!el) return;
      updates.push([el, attribute, el.getAttribute(attribute) ?? ""]);
      el.setAttribute(attribute, value);
    };

    const prevTitle = document.title;
    document.title = title;
    titleTags.forEach((selector) => setAttr(selector, "content", title));
    descriptionTags.forEach((selector) =>
      setAttr(selector, "content", description),
    );
    imageTags.forEach((selector) => setAttr(selector, "content", image));
    imageAltTags.forEach((selector) => setAttr(selector, "content", imageAlt));
    setAttr('meta[property="og:type"]', "content", type);
    setAttr('meta[name="robots"]', "content", robots);

    let canonicalEl = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    const prevCanonicalHref = canonicalEl?.getAttribute("href") ?? null;
    if (canonical) {
      if (!canonicalEl) {
        canonicalEl = document.createElement("link");
        canonicalEl.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalEl);
        created.push(canonicalEl);
      }
      canonicalEl.setAttribute("href", url);
      setAttr('meta[property="og:url"]', "content", url);
    } else if (canonicalEl) {
      canonicalEl.remove();
    }

    let jsonLdEl = document.getElementById(
      "route-jsonld",
    ) as HTMLScriptElement | null;
    const prevJsonLd = jsonLdEl?.textContent ?? null;
    if (serializedJsonLd) {
      if (!jsonLdEl) {
        jsonLdEl = document.createElement("script");
        jsonLdEl.id = "route-jsonld";
        jsonLdEl.type = "application/ld+json";
        document.head.appendChild(jsonLdEl);
        created.push(jsonLdEl);
      }
      jsonLdEl.textContent = serializedJsonLd;
    } else if (jsonLdEl) {
      jsonLdEl.remove();
    }

    return () => {
      document.title = prevTitle;
      for (const [el, attribute, previous] of updates) {
        el.setAttribute(attribute, previous);
      }
      for (const el of created) {
        el.remove();
      }
      if (!canonical && prevCanonicalHref) {
        const restored = document.createElement("link");
        restored.setAttribute("rel", "canonical");
        restored.setAttribute("href", prevCanonicalHref);
        document.head.appendChild(restored);
      }
      if (!serializedJsonLd && prevJsonLd) {
        const restored = document.createElement("script");
        restored.id = "route-jsonld";
        restored.type = "application/ld+json";
        restored.textContent = prevJsonLd;
        document.head.appendChild(restored);
      }
    };
  }, [
    title,
    description,
    url,
    type,
    image,
    imageAlt,
    robots,
    canonical,
    serializedJsonLd,
  ]);
}
