import Link from "next/link";
import { MessageCircle } from "lucide-react";

const wa = "https://wa.me/919324161963?text=" + encodeURIComponent("Hello ZAPP Digital, I would like to discuss a project.");
const cols = [
  ["Company", [["About", "/about"], ["Portfolio", "/portfolio"], ["How We Work", "/how-we-work"], ["Contact", "/contact"]]],
  ["Explore", [["Services", "/services"], ["Toolkit", "/toolkit"], ["Privacy Policy", "/privacy-policy"], ["Terms", "/terms-and-conditions"]]],
] as const;

export default function Footer() {
  return (
    <>
      <footer className="border-t border-[#192B49] bg-[#101D35] px-5 pb-28 pt-14 text-[#B9C3D9]">
        <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-4">
          <div className="sm:col-span-2"><p className="font-semibold text-[#101D35]"><img src="/logo-icon.svg" alt="" className="mr-2 inline h-10 w-10" />ZAPP DIGITAL</p><p className="mt-3 max-w-xs text-sm">Websites, digital marketing and AI solutions from Virar, Maharashtra.</p><a href="tel:+919324161963" className="mt-3 block text-sm">+91 93241 61963</a></div>
          {cols.map(([title, items]) => (
            <div key={title} className="text-sm"><p className="font-semibold text-[#101D35]">{title}</p>{items.map(([n, h]) => <Link key={h} href={h} className="mt-3 block hover:text-[#101D35]">{n}</Link>)}</div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl text-xs">© ZAPP DIGITAL</p>
      </footer>
      <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat with ZAPP Digital on WhatsApp" className="fixed bottom-[88px] right-4 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 sm:right-6"><MessageCircle /></a>
    </>
  );
}
