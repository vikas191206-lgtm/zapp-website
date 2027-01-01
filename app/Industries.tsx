"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const all = `Real Estate|Builders and brokers|Getting serious buyer enquiries|Project website, Meta lead ads, Google Search, WhatsApp follow-up
E-commerce|Online sellers and D2C brands|Turning visitors into orders|Online store, Shopping ads, retargeting, conversion fixes
Fashion & Clothing|Clothing brands and boutiques|Standing out among similar products|Brand identity, product creatives, social campaigns, store
Electronics|Electronics sellers and service centres|Price comparison by buyers|Product catalogue, Google Shopping, local SEO
Healthcare|Clinics, dentists and hospitals|Building patient trust|Clinic website, appointment booking, local SEO, compliant ads
Education|Schools, coaching and online courses|Filling admissions on time|Admission landing pages, Google and social ads, enquiry system
Restaurants & Food|Restaurants, cafes and cloud kitchens|Getting found nearby|Online menu, Google Business Profile, food creatives, offers
Travel & Tourism|Travel agencies and tour operators|Seasonal demand|Package pages, SEO, destination campaigns
Automotive|Dealers and garages|Getting test drive and service bookings|Booking forms, local ads, Google profile
Beauty & Cosmetics|Salons and cosmetic brands|Keeping customers coming back|Social content, booking, offers
Construction|Contractors and material suppliers|Proving quality of work|Project gallery, company profile, search ads
Finance|Advisors and finance services|Earning trust under ad rules|Clear website, educational content, compliant campaigns
Hospitality|Hotels and resorts|Relying heavily on booking platforms|Hotel website, direct booking, SEO
Local Businesses|Shops and service providers|Low local visibility|Simple website, Google Business Profile, WhatsApp
Startups|New ventures|Testing demand on a small budget|Landing page, brand basics, small test campaigns`.split("\n").map((r) => r.split("|"));

export default function Industries() {
  const [i, setI] = useState(0);
  useEffect(() => { const n = all.findIndex((x) => x[0] === decodeURIComponent(location.hash.slice(1))); if (n >= 0) setI(n); }, []);
  const [name, who, challenge, plan] = all[i];
  return (
    <section className="bg-[#FFF4E5] px-5 py-20 text-[#080D18]">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-[clamp(2.25rem,5vw,3.25rem)]">Find Your <span className="text-[#1764F5]">Industry Solution</span></h2>
        <p className="mt-3 text-[#515A69]">Select your industry to see tailored digital marketing strategies and services.</p>
        <div className="mt-8 flex flex-wrap gap-2">{all.map((x, n) => <button key={x[0]} onClick={() => setI(n)} aria-pressed={n === i} className={`rounded-md px-4 py-2 text-sm font-semibold ${n === i ? "bg-[#1764F5] text-white" : "bg-white"}`}>{x[0]}</button>)}</div>
        <div aria-live="polite" className="mt-6 grid gap-8 rounded-xl bg-white p-8 md:grid-cols-2">
          <div><h3 className="text-3xl">{name}</h3><p className="mt-2 text-[#515A69]">{who}</p><p className="mt-5"><b>Challenge:</b> {challenge}.</p></div>
          <div><p><b>Recommended:</b> {plan}.</p><p className="mt-3"><b>Strategy:</b> understand your customers, set up the basics, test a small campaign, then improve from real results.</p><div className="mt-6 flex flex-wrap gap-4"><Link href="/contact" className="rounded-md bg-[#1764F5] px-5 py-3 font-bold text-white">Discuss my business</Link><Link href="/portfolio" className="py-3 underline">See our work</Link></div></div>
        </div>
      </div>
    </section>
  );
}
