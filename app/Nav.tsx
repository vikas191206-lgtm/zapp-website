"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

const links = [["Home", "/"], ["Services", "/services"], ["Industries", "/industries"], ["About", "/about"], ["Portfolio", "/portfolio"], ["Toolkit", "/toolkit"], ["How We Work", "/how-we-work"], ["Contact", "/contact"]];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-[#FFF4E5] text-[#080D18]">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between px-5 py-4">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 text-3xl [font-family:var(--font-anton),Impact,sans-serif]"><img src="/logo-icon.svg" alt="" className="h-11 w-11" />ZAPP DIGITAL</Link>
        <button className="p-2 xl:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 py-4 text-sm font-semibold xl:flex xl:w-auto xl:flex-row xl:items-center xl:gap-7 xl:py-0`}>
          {links.map(([name, href]) => {
            const on = href === "/" ? path === "/" : path.startsWith(href);
            return <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={on ? "page" : undefined} className={`border-b-2 py-1 transition hover:text-[#1764F5] ${on ? "border-[#1764F5] text-[#1764F5]" : "border-transparent"}`}>{name}</Link>;
          })}
          <Link href="/contact" onClick={() => setOpen(false)} className="flex w-fit items-center gap-2 rounded-xl bg-[#1764F5] px-5 py-3 text-white">Let’s Talk <ArrowRight size={16} /></Link>
        </div>
      </nav>
    </header>
  );
}
