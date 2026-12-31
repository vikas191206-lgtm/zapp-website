import fs from "node:fs";
import path from "node:path";
const read = (f) => fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "");
const edit = (f, fn) => fs.existsSync(f) && fs.writeFileSync(f, fn(read(f)));
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const solid = /bg-\[#(8ab8ff|3b6fd4|2563EB|315EFB)\](?!\/)/i;

const recolor = (line) => {
  if (solid.test(line)) {
    line = line.replace(/text-\[#0b1020\]/gi, "text-white");
    if (!line.includes("text-white")) line = line.replace(solid, "$& text-white");
  } else if (!line.includes("#25D366")) line = line.replace(/(?<!hover:)\btext-white\b/g, "text-[#17191F]");
  return line
    .replace(/bg-\[#(0b1020|050816)\]/gi, "bg-[#F7F7F4]")
    .replace(/bg-\[#(080c18|121829|101A30|0B1330|f4f2ee)\](\/\d+)?/gi, "bg-white")
    .replace(/bg-white\/5/g, "bg-white")
    .replace(/border-white\/\d+/g, "border-[#E6E8ED]")
    .replace(/text-slate-100|text-\[#0b1020\]/gi, "text-[#17191F]")
    .replace(/text-slate-(300|400|600)|text-\[#A7B2C5\]/gi, "text-[#737780]")
    .replace(/hover:text-white/g, "hover:text-[#17191F]")
    .replace(/#(8ab8ff|3b6fd4|2563EB|00D9FF)/gi, "#315EFB")
    .replace(/shadow-\[[^\]]*#315EFB[^\]]*\]/gi, "shadow-sm");
};

for (const f of walk("app").filter((f) => f.endsWith(".tsx"))) edit(f, (t) => t.split("\n").map(recolor).join("\n"));

edit("app/page.tsx", (t) => {
  t = t.replace("Digital Solutions for a Smarter Future.", "Building Digital Experiences That Move Businesses Forward.")
    .replace("We help businesses build, grow and transform through innovative websites, digital experiences and intelligent AI solutions.", "ZAPP AI helps businesses grow through thoughtful design, powerful digital solutions and intelligent technology.");
  const why = `<section className="border-y border-[#E6E8ED] bg-[#F7F7F4] px-5 py-20 text-[#17191F]">
        <div className="mx-auto max-w-6xl"><h2 className="text-3xl font-semibold">Why choose us</h2>
          <dl className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
            {[["One person, start to finish", "You explain your needs once, to the person who does the work."], ["Plain language", "No confusing jargon."], ["Agreed scope first", "You know what is included before work starts."]].map(([a, b]) => <div key={a} className="border-t border-[#17191F] pt-4"><dt className="font-semibold">{a}</dt><dd className="mt-2 text-[#737780]">{b}</dd></div>)}
          </dl></div>
      </section>
      `;
  return t.includes("Why choose us") ? t : t.replace('<Page title="Featured services"', why + '<Page title="Featured services"');
});

edit("app/Nav.tsx", (t) => t.includes('["Home", "/"]') ? t : t.replace('const links = [', 'const links = [["Home", "/"], ').replaceAll("path.startsWith(href)", '(href === "/" ? path === "/" : path.startsWith(href))'));
edit("app/services-data.ts", (t) => t.replaceAll("ai-automation", "ai-integration"));
edit("app/ui.tsx", (t) => t.replaceAll("ai-automation", "ai-integration"));
edit("app/layout.tsx", (t) => t.includes("Manrope") ? t :
  'import { Manrope } from "next/font/google";\n' + t.replace("<Suspense><Nav />", "<div className={manrope.className}><Suspense><Nav />").replace("<Footer />", "<Footer /></div>").replace("export const metadata", 'const manrope = Manrope({ subsets: ["latin"] });\n\nexport const metadata'));
edit("app/globals.css", (t) => t.includes("zapp-light") ? t : t + `
/* zapp-light */
:root { --background: #F7F7F4; --foreground: #17191F; color-scheme: light; }
body { background: #F7F7F4; color: #17191F; }
@media (prefers-reduced-motion: no-preference) {
  main { animation: rise .5s ease-out; }
  @keyframes rise { from { opacity: 0; transform: translateY(8px); } }
}
`);
console.log("Naya theme lag gaya");
