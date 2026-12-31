import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "");
const edit = (f, fn) => fs.existsSync(f) && fs.writeFileSync(f, fn(read(f)));
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const colors = [[/#F7F7F4/gi, "#F1EBDD"], [/#17191F/gi, "#101D35"], [/#737780/gi, "#6F7480"], [/#315EFB/gi, "#344D75"], [/#E6E8ED/gi, "#E5E2DA"]];

for (const f of walk("app").filter((f) => /\.(tsx|css)$/.test(f))) edit(f, (t) => colors.reduce((s, [a, b]) => s.replace(a, b), t).replace(/--foreground: #101D35/, "--foreground: #20242C"));

const onNavy = (s) => s.replace(/text-\[#101D35\]/g, "text-white").replace(/text-\[#(6F7480|344D75)\]/g, "text-[#B9C3D9]").replace(/bg-white/g, "bg-[#101D35]").replace(/border-\[#E5E2DA\]/g, "border-[#192B49]");

edit("app/Footer.tsx", (t) => {
  if (t.includes("zapp-logo.png")) return t;
  const i = t.indexOf("<footer"), j = t.indexOf("</footer>");
  const foot = onNavy(t.slice(i, j)).replace(">ZAPP AI</p>", '><img src="/zapp-logo.png" alt="" className="mr-2 inline h-10 w-10" />ZAPP AI</p>');
  return t.slice(0, i) + foot + t.slice(j);
});

edit("app/page.tsx", (t) => {
  const k = t.indexOf("Understand. Plan. Build.");
  if (k < 0) return t;
  const i = t.lastIndexOf("<section", k), j = t.indexOf("</section>", k);
  const part = onNavy(t.slice(i, j)).replace('className={btn + " mt-12"}', 'className="mt-12 inline-block rounded-md bg-white px-6 py-3 font-semibold text-[#101D35]"');
  return t.slice(0, i) + part + t.slice(j);
});

edit("app/contact/page.tsx", (t) => t.includes("rounded-2xl") ? t : t
  .replace('className="space-y-6 text-[#6F7480]"', 'className="space-y-6 rounded-2xl bg-[#101D35] p-8 text-white"')
  .replace("<ContactForm />", '<div className="rounded-2xl bg-white p-6"><ContactForm /></div>'));

edit("app/ContactForm.tsx", (t) => t.replace(/const box = "[^"]*";/, 'const box = "w-full rounded-lg border border-[#E5E2DA] bg-white p-4 text-[#20242C]";'));

edit("next.config.ts", (t) => t.includes("devIndicators") ? t : t.replace(/const nextConfig: NextConfig = \{/, "$&\n  devIndicators: false,"));
console.log("Cream theme lag gaya");
