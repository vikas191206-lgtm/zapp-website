import fs from "node:fs";
const edit = (file, fn) => fs.existsSync(file) && fs.writeFileSync(file, fn(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "")));

edit("app/layout.tsx", (t) => t.includes("./Nav") ? t :
  'import { Suspense } from "react";\nimport Nav from "./Nav";\nimport Footer from "./Footer";\n' + t.replace("{children}", "<Suspense><Nav /></Suspense>{children}<Footer />"));
edit("app/globals.css", (t) => t.replace(/font-family: Arial[^;]*;/, "font-family: var(--font-geist-sans), sans-serif;"));
edit("app/services/[slug]/page.tsx", (t) => t.replace("{s.icon} ", "").replace('"/#services"', '"/services"'));
edit("app/Process.tsx", (t) => t.replace(/\s*<span aria-hidden="true" className="text-2xl">\{x\.icon\}<\/span>/, "").replaceAll('"#contact"', '"/contact"'));
edit("app/ContactForm.tsx", (t) => t.replace('"Send Message"', '"Send Project Enquiry"'));
edit("app/sitemap.ts", (t) => t.includes('"/about"') ? t : t.replace('"/toolkit", ', '"/toolkit", "/services", "/about", "/how-we-work", "/contact", "/portfolio", "/portfolio/zapp-ai-website", "/terms-and-conditions", '));
for (const f of ["app/services/[slug]/page.tsx", "app/toolkit/page.tsx", "app/privacy-policy/page.tsx", "app/Process.tsx", "app/ContactForm.tsx"])
  edit(f, (t) => t.replaceAll("#050816", "#0b1020").replaceAll("#00D9FF", "#8ab8ff").replaceAll("#2563EB", "#3b6fd4"));
console.log("Redesign lag gaya");
