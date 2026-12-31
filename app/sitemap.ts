import { services } from "./services-data";

export default function sitemap() {
  const site = "https://zapp-website-ten.vercel.app";
  return ["", "/toolkit", "/industries", "/services", "/about", "/how-we-work", "/contact", "/portfolio", "/portfolio/zapp-ai-website", "/terms-and-conditions", "/privacy-policy", ...services.map((s) => `/services/${s.slug}`)].map((path) => ({ url: site + path }));
}

