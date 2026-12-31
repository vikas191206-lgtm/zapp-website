import Hero from "./Hero";
import Industries from "./Industries";
import Link from "next/link";
import { ServiceList } from "./ui";

const wrap = "mx-auto max-w-6xl px-5 py-20";
const label = "text-sm font-semibold text-[#344D75]";
const h2 = "mt-3 text-3xl font-semibold tracking-tight md:text-4xl";
const btn = "rounded-md bg-[#101D35] px-6 py-3 font-semibold text-white";

export default function Home() {
  return (
    <main className="bg-[#F1EBDD] text-[#20242C]">
      <Hero />
      <Industries />

      <section className="bg-white">
        <div className={wrap + " grid gap-10 md:grid-cols-2"}>
          <div><p className={label}>About ZAPP Digital</p><h2 className={h2 + " text-[#101D35]"}>Built around your business, not buzzwords.</h2></div>
          <div className="text-[#6F7480]"><p>ZAPP Digital is run by Vikas in Virar. You talk directly to the person doing the work.</p><Link href="/about" className="mt-4 inline-block underline">More about us</Link></div>
        </div>
      </section>

      <section className={wrap}><p className={label}>What we do</p><h2 className={h2 + " mb-10 text-[#101D35]"}>Our services</h2><ServiceList /></section>

      <section className="bg-[#101D35] text-white">
        <div className={wrap}>
          <h2 className={h2}>Why choose ZAPP Digital</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[["Direct communication", "No layers between you and the work."], ["Agreed scope", "You know what is included before we start."], ["Plain language", "Every step is explained simply."]].map(([a, b]) => <div key={a} className="border-t border-[#344D75] pt-5"><h3 className="font-semibold">{a}</h3><p className="mt-2 text-[#B9C3D9]">{b}</p></div>)}
          </div>
        </div>
      </section>

      <section className={wrap}>
        <h2 className={h2 + " text-[#101D35]"}>How we work</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">{["Understand", "Plan", "Build", "Deliver"].map((s, i) => <li key={s} className="border-l-2 border-[#344D75] pl-4"><span className={label}>0{i + 1}</span><p className="mt-2 text-xl">{s}</p></li>)}</ol>
        <Link href="/how-we-work" className="mt-8 inline-block underline">See the full process</Link>
      </section>

      <section className="bg-white">
        <div className={wrap}>
          <p className={label}>Selected work</p><h2 className={h2 + " text-[#101D35]"}>ZAPP DIGITAL Official Website</h2>
          <p className="mt-4 max-w-xl text-[#6F7480]">Our internal project: service pages, working tools and an enquiry system.</p>
          <Link href="/portfolio" className="mt-6 inline-block underline">View our work</Link>
        </div>
      </section>

      <section className={wrap + " text-center"}><h2 className={h2 + " text-[#101D35]"}>Have a goal in mind?</h2><p className="mt-4 text-[#6F7480]">Tell us about your business and what you want to achieve.</p><Link href="/contact" className={btn + " mt-8 inline-block"}>Start a project</Link></section>
    </main>
  );
}
