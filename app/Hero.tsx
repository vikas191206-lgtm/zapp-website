"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { db } from "./admin/client";

const btn = "flex items-center gap-3 rounded-xl px-7 py-3.5 font-bold transition hover:-translate-y-0.5";

export default function Hero() {
  const [copy, setCopy] = useState<Record<string, string>>({});
  useEffect(() => { db.from("site_items").select("title,details").eq("module", "content").then(({ data }) => setCopy(Object.fromEntries((data ?? []).map((d) => [d.title, d.details])))); }, []);
  return (
    <section className="overflow-hidden bg-[#FFF4E5] text-[#080D18]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 lg:grid-cols-[1.05fr_1fr] lg:pr-0">
        <div>
          <p className="flex items-center gap-3 font-semibold"><span className="h-0.5 w-8 bg-[#1764F5]" />Build. Grow. Innovate.</p>
          <h1 className="mt-5 text-[clamp(2.75rem,5.6vw,5rem)] leading-[1.08]">{copy.hero_title ?? <>Build Your Digital<br />Future With <span className="text-[#1764F5]">ZAPP.</span></>}</h1>
          <p className="mt-5 max-w-xl text-lg">{copy.hero_text ?? "ZAPP DIGITAL helps businesses grow through thoughtful design, powerful digital solutions and intelligent technology."}</p>
          <div className="mt-8 flex flex-wrap gap-5">
            <Link href="/services" className={btn + " bg-[#1764F5] text-white"}>Explore Our Services <ArrowRight size={18} /></Link>
            <Link href="/contact" className={btn + " border-2 border-[#07162D]"}>Start a Project <ArrowRight size={18} /></Link>
          </div>
        </div>
        <img src="/hero-visual.jpg" width={1592} height={852} alt="Illustration of a laptop showing a business website, with sample statistic cards and a list of services" className="w-full [mask-image:linear-gradient(to_right,transparent,black_8%)]" />
      </div>
    </section>
  );
}
