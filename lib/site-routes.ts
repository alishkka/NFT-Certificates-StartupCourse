/** Hash routes of the public site. The product itself lives at "#app" and "#verify". */
export const SITE_PAGES = [
  "about",
  "project",
  "gallery",
  "news",
  "contacts",
  "for-graduates",
  "for-employers",
  "for-organizers",
] as const;

export type SitePage = (typeof SITE_PAGES)[number];
export type Route = { kind: "product" } | { kind: "landing" } | { kind: "page"; page: SitePage };

const PRODUCT_HASHES = ["#app", "#verify"];

export function resolveRoute(hash: string, search: string, hasLanding: boolean): Route {
  if (!hasLanding || PRODUCT_HASHES.includes(hash) || new URLSearchParams(search).has("certificate")) {
    return { kind: "product" };
  }
  const name = hash.replace(/^#\/?/, "");
  const page = SITE_PAGES.find((candidate) => candidate === name);
  return page ? { kind: "page", page } : { kind: "landing" };
}
