"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { db } from "./admin/client";

export default function Hero() {
  const [copy, setCopy] = useState<Record<string, string>>({});
  useEffect(() => { db.from("site_items").select("title,details").eq("module", "content").then(({ data }) => setCopy(Object.fromEntries((data ?? []).map((d) => [d.title, d.details])))); }, []);
  return (
    <section className="bg-[#F1EBDD] px-5 py-20 text-[#20242C]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-sm font-semibold text-[#344D75]">Build. Grow. Innovate.</p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-[#101D35] md:text-5xl">{copy.hero_title ?? "Build Your Digital Future With ZAPP."}</h1>
          <p className="mt-6 max-w-lg text-lg text-[#6F7480]">{copy.hero_text ?? "ZAPP DIGITAL helps businesses grow through thoughtful design, powerful digital solutions and intelligent technology."}</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/services" className="rounded-md bg-[#101D35] px-6 py-3 font-semibold text-white">Explore Our Services</Link>
            <Link href="/contact" className="rounded-md border border-[#101D35] px-6 py-3 font-semibold">Start a Project</Link>
          </div>
        </div>
        <div className="rounded-lg bg-[#101D35] p-8 text-white">
          <p className="text-2xl">Clarity before code.</p>
          {["Understand", "Build", "Improve"].map((s, i) => <p key={s} className="mt-5 flex gap-5 border-t border-[#344D75] pt-5"><span className="text-[#B9C3D9]">0{i + 1}</span>{s}</p>)}
        </div>
      </div>
    </section>
  );
}
