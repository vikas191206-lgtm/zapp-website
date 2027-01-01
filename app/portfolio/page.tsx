"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { db } from "../admin/client";

const filters = ["All", "Website", "Application", "Branding", "E-commerce", "AI Solutions"];
const projects = [{ name: "ZAPP DIGITAL Official Website", type: "Website", href: "/portfolio/zapp-ai-website", text: "Internal project, live and still improving.", tech: "Next.js, TypeScript, Tailwind CSS, Supabase, Vercel" }];

export default function Portfolio() {
  const [f, setF] = useState("All");
  const [extra, setExtra] = useState<typeof projects>([]);
  useEffect(() => { db.from("site_items").select("title,status,details").eq("module", "portfolio").eq("published", true).then(({ data }) => setExtra((data ?? []).map((d) => ({ name: d.title, type: d.status, href: "/contact", text: d.details, tech: "" })))); }, []);
  const list = [...projects, ...extra].filter((p) => f === "All" || p.type === f);
  return (
    <main className="min-h-screen bg-[#FFF4E5] px-5 py-20 text-[#080D18]">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-5xl font-semibold text-[#07162D]">Our Work</h1>
        <div className="mt-8 flex flex-wrap gap-3">{filters.map((x) => <button key={x} onClick={() => setF(x)} aria-pressed={f === x} className={`rounded-md border border-[#07162D] px-4 py-2 text-sm ${f === x ? "bg-[#07162D] text-white" : ""}`}>{x}</button>)}</div>
        {list.map((p) => <Link key={p.name} href={p.href} className="mt-10 block rounded-lg bg-white p-8"><p className="text-sm text-[#1764F5]">{p.type}</p><h2 className="mt-3 text-3xl text-[#07162D]">{p.name}</h2><p className="mt-3 text-[#515A69]">{p.text}</p><p className="mt-2 text-sm">{p.tech}</p><p className="mt-5 underline">{p.href === "/contact" ? "Ask about this" : "View project"}</p></Link>)}
        {!list.length && <p className="mt-10">More projects are coming soon.</p>}
      </div>
    </main>
  );
}
