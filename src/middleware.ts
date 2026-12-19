import { defineMiddleware } from "astro:middleware";
import { productPages } from "./products";

// <slug>.chengdai.dev serves /<slug>. Kept because shipped apps link to these
// URLs (e.g. lingon.chengdai.dev/privacy); pages declare the path URL as canonical.
const pageSlugs = new Set(productPages.map((p) => p.slug));

export const onRequest = defineMiddleware((context, next) => {
  const host = context.request.headers.get("host") ?? "";
  const subdomain = host.split(".")[0];

  if (pageSlugs.has(subdomain) && !context.url.pathname.startsWith(`/${subdomain}`)) {
    return context.rewrite(`/${subdomain}${context.url.pathname}`);
  }

  return next();
});
