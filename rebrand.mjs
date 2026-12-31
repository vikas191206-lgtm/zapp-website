import fs from "node:fs";
import path from "node:path";
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const edit = (f, fn) => fs.existsSync(f) && fs.writeFileSync(f, fn(fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "")));

for (const f of walk("app").filter((f) => /\.tsx?$/.test(f)))
  edit(f, (t) => t.replaceAll("ZAPP AI", "ZAPP DIGITAL").replaceAll("Zapp AI", "ZAPP Digital").replaceAll("/zapp-logo.png", "/logo-icon.svg"));

edit("app/layout.tsx", (t) => t
  .replace(/title: ".*?",/, 'title: "ZAPP Digital | Website Development & Digital Marketing in Virar",')
  .replace(/description: ".*?",/, 'description: "ZAPP Digital helps businesses grow through website development, creative design, digital marketing and technology solutions.",')
  .replace(/\n\s*openGraph:[^\n]*/, "")
  .replace(/(export const metadata[^\n]*\{)/, '$1\n  openGraph: { siteName: "ZAPP Digital", type: "website" },'));

edit("app/page.tsx", (t) => t
  .replace(/(<h1[^>]*>)[\s\S]*?(<\/h1>)/, "$1Build Your Digital Future With ZAPP.$2")
  .replace(/ZAPP Digital helps businesses grow through thoughtful design[^<]*/, "We create powerful digital experiences that help businesses build their presence, connect with customers and grow.")
  .replace("Websites · Marketing · AI", "Build. Grow. Innovate.")
  .replace("Let’s Talk", "Start a Project"));

edit("app/contact/page.tsx", (t) => t.replace("Let’s Build Something Great Together.", "Let’s Build Something Meaningful."));
fs.rmSync("app/icon.png", { force: true });
console.log("ZAPP Digital rebrand ho gaya");
