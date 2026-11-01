// Structured data for Han Market, centralised for both language homepages.
// Only valid schema.org types are used ("@type": "Market" is not a valid schema.org type).
// Both languages share a single language-agnostic @id so Google resolves them to one entity.
import { market, text, type Language } from "../data/content";
import { type Topic, type TopicContent } from "../data/topics";

const FALLBACK_ROOT = "https://hanmarket.org";

function root(siteBase?: string): string {
  return (siteBase || FALLBACK_ROOT).replace(/\/$/, "");
}

export function buildSchemas(lang: Language, siteBase?: string): Record<string, unknown>[] {
  const c = text[lang];
  const siteRoot = root(siteBase);
  const pageUrl = siteRoot + (lang === "vi" ? "/" : "/en/");

  const website = buildWebSite(siteRoot, lang);

  const attraction: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": ["TouristAttraction", "Place"],
    "@id": `${siteRoot}/#attraction`,
    name: lang === "vi" ? "Chợ Hàn" : "Han Market",
    alternateName: lang === "vi" ? ["Han Market", "Đà Nẵng Chợ Hàn"] : ["Chợ Hàn", "Da Nang Han Market"],
    description: c.meta.description,
    url: pageUrl,
    image: [`${siteRoot}/images/han-market-overview.jpg`, `${siteRoot}/images/han-market-vegetables.jpg`, `${siteRoot}/images/han-market-produce.jpg`],
    address: {
      "@type": "PostalAddress",
      streetAddress: "119 Trần Phú",
      addressLocality: "Hải Châu",
      addressRegion: "Đà Nẵng",
      postalCode: "550000",
      addressCountry: "VN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: market.geo.latitude,
      longitude: market.geo.longitude,
    },
    hasMap: market.mapsShareUrl,
    sameAs: [market.mapsShareUrl],
  };

  const faq: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faq.items.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return [attraction, faq, website];
}

// A site-level WebSite entity shared by home and topic pages.
function buildWebSite(siteRoot: string, lang: Language): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": siteRoot + "/#website",
    name: text[lang].siteName,
    url: siteRoot + (lang === "vi" ? "/" : "/en/"),
    inLanguage: lang === "vi" ? "vi-VN" : "en-US",
  };
}

// Structured data for an individual topic (long-tail) page.
// BreadcrumbList anchors the page under Home; WebPage references the shared
// #attraction entity so topic pages resolve to the same market entity.
export function buildTopicSchemas(topic: Topic, lang: Language, path: string, siteBase?: string): Record<string, unknown>[] {
  const c: TopicContent = topic[lang];
  const siteRoot = root(siteBase);
  const pageUrl = siteRoot + path;
  const homePath = lang === "vi" ? "/" : "/en/";
  const homeUrl = siteRoot + homePath;

  const breadcrumb: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: lang === "vi" ? "Trang chủ" : "Home",
        item: homeUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: c.h1,
        item: pageUrl,
      },
    ],
  };

  const webPage: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl + "#webpage",
    url: pageUrl,
    name: c.h1,
    description: c.metaDescription,
    inLanguage: lang === "vi" ? "vi-VN" : "en-US",
    isPartOf: { "@type": "WebSite", "@id": siteRoot + "/#website" },
    about: { "@type": ["TouristAttraction", "Place"], "@id": siteRoot + "/#attraction" },
    breadcrumb: { "@id": pageUrl + "#breadcrumb" },
  };
  (breadcrumb as Record<string, unknown>)["@id"] = pageUrl + "#breadcrumb";

  const items: Record<string, unknown>[] = [buildWebSite(siteRoot, lang), webPage, breadcrumb];

  if (c.faq.length > 0) {
    items.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return items;
}

