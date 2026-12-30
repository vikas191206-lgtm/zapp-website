import { services } from "./services-data";

export default function sitemap() {
  const site = "https://zapp-website-ten.vercel.app";
  return ["", "/toolkit", "/privacy-policy", ...services.map((s) => `/services/${s.slug}`)].map((path) => ({ url: site + path }));
}

