import fs from "node:fs";
const edit = (f, fn) => fs.existsSync(f) && fs.writeFileSync(f, fn(fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "")));
edit("app/Hero.tsx", (t) => t.includes("site_items") ? t : t
  .replace('import { useState } from "react";', 'import { useEffect, useState } from "react";\nimport { db } from "./admin/client";')
  .replace('  const [tilt, setTilt] = useState("");', `  const [tilt, setTilt] = useState("");
  const [copy, setCopy] = useState<Record<string, string>>({});
  useEffect(() => { db.from("site_items").select("title,details").eq("module", "content").then(({ data }) => setCopy(Object.fromEntries((data ?? []).map((d) => [d.title, d.details])))); }, []);`)
  .replace("Your Business Deserves a Powerful Digital Presence.</h1>", '{copy.hero_title ?? "Your Business Deserves a Powerful Digital Presence."}</h1>')
  .replace(/>(From creative digital marketing[^<]*)<\/p>/, '>{copy.hero_text ?? "$1"}</p>'));
edit("app/portfolio/page.tsx", (t) => t.includes("site_items") ? t : t
  .replace('import { useState } from "react";', 'import { useEffect, useState } from "react";\nimport { db } from "../admin/client";')
  .replace("const list = projects.filter", `const [extra, setExtra] = useState<typeof projects>([]);
  useEffect(() => { db.from("site_items").select("title,status,details").eq("module", "portfolio").eq("published", true).then(({ data }) => setExtra((data ?? []).map((d) => ({ name: d.title, type: d.status, href: "/contact", text: d.details, tech: "" })))); }, []);
  const list = [...projects, ...extra].filter`)
  .replace(">View project</p>", '>{p.href === "/contact" ? "Ask about this" : "View project"}</p>'));
console.log("Admin modules lag gaye");
