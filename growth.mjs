import fs from "node:fs";
const edit = (f, fn) => fs.existsSync(f) && fs.writeFileSync(f, fn(fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "")));
edit("app/page.tsx", (t) => t.includes("<Hero />") ? t :
  'import Hero from "./Hero";\nimport Industries from "./Industries";\n' + t.replace(/<section[\s\S]*?<\/section>/, "<Hero />\n      <Industries />"));
edit("app/Nav.tsx", (t) => t.includes('"/industries"') ? t : t.replace('["Services", "/services"], ', '["Services", "/services"], ["Industries", "/industries"], '));
edit("app/sitemap.ts", (t) => t.includes('"/industries"') ? t : t.replace('"/toolkit", ', '"/toolkit", "/industries", '));
console.log("Hero aur industry explorer lag gaya");
