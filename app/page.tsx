import Link from "next/link";
import { ArrowRight, Bot, ChartColumn, Gem, Globe, Headphones, Palette, Rocket, Search, Share2, ShieldCheck } from "lucide-react";
import Hero from "./Hero";
import IndustryCard from "./IndustryCard";

const services = [["Website Development", "website-development", Globe], ["SEO Optimization", "seo", Search], ["Digital Marketing", "digital-marketing", ChartColumn], ["Social Media Marketing", "social-media", Share2], ["Branding & Design", "branding-design", Palette], ["AI Integration", "ai-integration", Bot]] as const;
const why = [["Innovative Strategies", Rocket], ["Custom Solutions", Gem], ["Transparent Process", ShieldCheck], ["Ongoing Support", Headphones], ["Scalable Results", ChartColumn]] as const;
const more = [["About ZAPP Digital", "Run by Vikas in Virar. You talk directly to the person doing the work.", "/about"], ["Our Work", "See the ZAPP Digital website, our own internal project.", "/portfolio"], ["Toolkit", "Try free planners and calculators.", "/toolkit"], ["How We Work", "Understand, plan, build and deliver.", "/how-we-work"]];

export default function Home() {
  return (
    <main className="bg-white text-[#080D18]">
      <Hero />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-10 xl:grid-cols-[1fr_1.7fr_1.4fr]">
        <div>
          <p className="text-sm font-bold">OUR SERVICES</p>
          <h2 className="mt-3 text-4xl leading-tight">Digital Growth Solutions for Every <span className="text-[#1764F5]">Business.</span></h2>
          <p className="my-4 text-sm">From startups to established brands, we build custom digital solutions around your goals.</p>
          <Link href="/services" className="inline-flex items-center gap-2 rounded-xl bg-[#07162D] px-5 py-3 text-sm font-bold text-white">Explore All Services <ArrowRight size={16} /></Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{services.map(([n, slug, Icon]) => <Link key={slug} href={`/services/${slug}`} className="rounded-xl border border-[#E5E2DA] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#1764F5]"><Icon size={34} className="text-[#1764F5]" /><h3 className="mt-4 text-xl leading-snug">{n}</h3></Link>)}</div>
        <IndustryCard />
      </section>
      <section className="bg-[#07162D] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 xl:grid-cols-[1.1fr_2fr_0.9fr]">
          <div><p className="text-sm font-bold">WHY CHOOSE US</p><h2 className="mt-2 text-4xl leading-tight">Your Trusted Partner in <span className="text-[#4C8DFF]">Digital Growth.</span></h2></div>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-5">{why.map(([n, Icon]) => <div key={n}><Icon size={34} className="text-[#4C8DFF]" /><p className="mt-3 text-sm font-semibold">{n}</p></div>)}</div>
          <Link href="/contact" className="flex items-center justify-between gap-3 rounded-xl border border-[#1764F5] p-5 font-semibold">Let’s Build Something Amazing Together.<span className="rounded-full bg-[#1764F5] p-3"><ArrowRight size={18} /></span></Link>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">{more.map(([t, d, href]) => <Link key={href} href={href} className="border-t-2 border-[#07162D] pt-5"><h2 className="text-3xl">{t}</h2><p className="mt-3 text-[#515A69]">{d}</p></Link>)}</section>
    </main>
  );
}
