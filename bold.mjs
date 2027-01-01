import fs from "node:fs";
import path from "node:path";
const edit = (f, fn) => fs.existsSync(f) && fs.writeFileSync(f, fn(fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "")));
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const colors = [[/#F1EBDD/gi, "#FFF4E5"], [/#101D35/gi, "#07162D"], [/#(315EFB|344D75)/gi, "#1764F5"], [/#20242C/gi, "#080D18"], [/#(6F7480|666B75)/gi, "#515A69"]];
for (const f of walk("app").filter((f) => /\.(tsx|ts|css)$/.test(f))) edit(f, (t) => colors.reduce((s, [a, b]) => s.replace(a, b), t));
edit("app/layout.tsx", (t) => t.includes("Anton") ? t : 'import { Anton } from "next/font/google";\n' + t
  .replace(/Manrope/g, "Inter")
  .replace("className={manrope.className}", 'className={manrope.className + " " + anton.variable}')
  .replace("export const metadata", 'const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });\n\nexport const metadata'));
edit("app/globals.css", (t) => t.includes("--font-anton") ? t : t + '\nh1, h2, h3 { font-family: var(--font-anton), Impact, sans-serif !important; font-weight: 400 !important; letter-spacing: 0 !important; }\nhtml { scroll-behavior: smooth; }\n');
console.log("Bold design lag gaya");
