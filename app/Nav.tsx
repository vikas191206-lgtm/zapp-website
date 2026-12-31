"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [["Home", "/"], ["Services", "/services"], ["Industries", "/industries"], ["About", "/about"], ["Portfolio", "/portfolio"], ["Toolkit", "/toolkit"], ["How We Work", "/how-we-work"], ["Contact", "/contact"]];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E2DA] bg-[#F1EBDD]/95 text-[#101D35]">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 py-3">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2 font-semibold tracking-wide">
          <img src="/logo-icon.svg" alt="" className="h-10 w-10" />ZAPP DIGITAL
        </Link>
        <button className="p-2 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 py-4 text-sm lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-7 lg:py-0`}>
          {links.map(([name, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={(href === "/" ? path === "/" : path.startsWith(href)) ? "page" : undefined} className={(href === "/" ? path === "/" : path.startsWith(href)) ? "text-[#344D75]" : "text-[#6F7480] hover:text-[#101D35]"}>{name}</Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="rounded-md bg-[#344D75] px-4 py-2 font-semibold text-[#101D35]">Let’s Talk</Link>
        </div>
      </nav>
    </header>
  );
}
