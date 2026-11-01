// Shared language-pair mapping for canonical/hreflang and language switching.
// Centralises the vi/en path pairs so MainLayout and Header stay in sync.
import { TOPICS } from "../data/topics";

const LEGAL_PAIRS: Record<string, string> = {
  "/": "/en/",
  "/chinh-sach-rieng-tu/": "/en/privacy-policy/",
  "/dieu-khoan-su-dung/": "/en/terms-of-use/",
  "/tuy-chon-cookie/": "/en/cookie-settings/",
};

const TOPIC_PAIRS: Array<{ vi: string; en: string }> = TOPICS.map((t) => ({
  vi: `/${t.slug.vi}/`,
  en: `/en/${t.slug.en}/`,
}));

export interface LangPair {
  vi: string;
  en: string;
}

export function languagePair(pathname: string): LangPair {
  const p = pathname.endsWith("/") ? pathname : pathname + "/";

  if (LEGAL_PAIRS[p]) return { vi: p, en: LEGAL_PAIRS[p] };
  const viForEn = Object.keys(LEGAL_PAIRS).find((k) => LEGAL_PAIRS[k] === p);
  if (viForEn) return { vi: viForEn, en: p };

  for (const pair of TOPIC_PAIRS) {
    if (p === pair.vi || p === pair.en) return { vi: pair.vi, en: pair.en };
  }

  return { vi: p, en: p };
}
