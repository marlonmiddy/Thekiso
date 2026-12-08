import { CATEGORIES } from "../lib/thekiso";

export default function sitemap() {
  const base = "https://your-final-domain.com";
  const routes = ["", "/work", "/about", "/contact", ...CATEGORIES.map((c) => `/work/${c.slug}`)];
  return routes.map((route) => ({ url: `${base}${route}`, lastModified: new Date(), changeFrequency: route === "" ? "weekly" : "monthly", priority: route === "" ? 1 : route.startsWith("/work/") ? 0.7 : 0.5 }));
}
