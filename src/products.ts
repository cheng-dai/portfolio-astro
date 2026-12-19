import data from "./products.json";

export type Status = "live" | "building" | "experiment";

export interface Product {
  slug: string;
  name: string;
  status: Status;
  platform: string;
  shortDescription: string;
  /** External link (store listing or live site). */
  url?: string;
  details?: string[];
  techStacks?: string[];
  // Products with these fields get a page at /<slug> (and <slug>.chengdai.dev).
  tagline?: string;
  description?: string;
  contactEmail?: string;
  features?: { title: string; description: string }[];
  faq?: { question: string; answer: string }[];
  privacy?: string;
}

export interface ProductPage extends Product {
  description: string;
  contactEmail: string;
  privacy: string;
}

export const products = data as Product[];

export const hasPage = (p: Product): p is ProductPage =>
  Boolean(p.description && p.contactEmail && p.privacy);

export const productPages = products.filter(hasPage);

export const findProductPage = (slug: string | undefined) =>
  productPages.find((p) => p.slug === slug);

/** Where a product links from the homepage: its own page if it has one. */
export const productHref = (p: Product) =>
  hasPage(p) ? `/${p.slug}` : p.url;
