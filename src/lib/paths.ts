import type { Lang } from "../data/content";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix a site-relative path with the deploy base (e.g. /portfolio). */
export const withBase = (path: string) => `${base}/${path.replace(/^\//, "")}`;

/** Home URL for a language. EN is the root; PT lives under /pt/. */
export const homeFor = (lang: Lang) => (lang === "en" ? `${base}/` : `${base}/pt/`);
