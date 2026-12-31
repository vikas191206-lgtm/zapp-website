"use client";
import { useState } from "react";
import { Briefcase, Building2, Factory, GraduationCap, HeartPulse, Plane, Shirt, ShoppingBag, UtensilsCrossed } from "lucide-react";

const make = (name: string, Icon: typeof Plane, who: string, list: string) => ({ name, Icon, who, list: list.split("|") });
const all = [
  make("E-commerce", ShoppingBag, "Online stores, D2C brands, sellers and retailers.", "Product creatives and photo direction|Meta and Google Shopping ads|Product landing pages|Store development|Conversion optimisation|Retargeting and sales funnels|Catalogue management"),
  make("Real Estate", Building2, "Builders, developers, brokers and consultants.", "Property lead generation|Project websites and landing pages|Meta lead campaigns|Google Search ads|Video creatives and virtual presentation|WhatsApp and CRM integration|Lead tracking and reports"),
  make("Restaurants & Food", UtensilsCrossed, "Restaurants, cafes, cloud kitchens and food brands.", "Restaurant website|Online menu design|Food creatives|Local SEO and Google Business Profile|Social media|Online ordering|Offers and campaigns"),
  make("Healthcare", HeartPulse, "Clinics, hospitals, dentists and providers.", "Healthcare website|Appointment booking|Local SEO|Patient enquiry campaigns|Social media and Google ads|Healthcare content|Privacy and ad-policy checks"),
  make("Education", GraduationCap, "Schools, colleges, coaching and online educators.", "Admission lead generation|Education website and landing pages|Google ads and social media|Course promotion|Online enquiry system|Student system integration"),
  make("Fashion & Lifestyle", Shirt, "Clothing, boutique, beauty and lifestyle brands.", "Brand identity and product creatives|Social campaigns|Influencer coordination|E-commerce store|Performance ads|Promotional landing pages"),
  make("Travel & Hospitality", Plane, "Hotels, resorts, agencies and tourism businesses.", "Hotel website|Booking integration|Travel landing pages|Destination marketing|SEO|Social media and Google ads"),
  make("Manufacturing", Factory, "Manufacturers, wholesalers and industrial suppliers.", "Corporate website|Product catalogue|B2B lead generation|Google Search ads and SEO|Digital company profile|Enquiry management"),
  make("Local & Professional", Briefcase, "Consultants, agencies and local service businesses.", "Business website|Local SEO and Google Business Profile|Lead generation|Social media|Online appointments|WhatsApp integration"),
];

export default function Industries() {
  const [i, setI] = useState(1);
  const { name, Icon, who, list } = all[i];
  return (
    <section className="bg-white px-5 py-20 text-[#20242C]">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold text-[#101D35] md:text-4xl">Digital Growth Solutions for Every Industry</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-[16rem_1fr]">
          <div className="flex flex-wrap content-start gap-2 lg:flex-col">{all.map((x, n) => <button key={x.name} onClick={() => setI(n)} aria-pressed={n === i} className={`flex items-center gap-3 rounded-md px-4 py-3 text-left text-sm ${n === i ? "bg-[#101D35] text-white" : "bg-[#F1EBDD]"}`}><x.Icon size={18} strokeWidth={1.5} />{x.name}</button>)}</div>
          <div aria-live="polite" className="relative overflow-hidden rounded-xl bg-[#F1EBDD] p-8">
            <Icon aria-hidden="true" strokeWidth={0.6} className="absolute -right-8 -top-8 h-56 w-56 text-[#315EFB]/20" />
            <h3 className="relative text-2xl font-semibold text-[#101D35]">{name} marketing</h3>
            <p className="relative mt-2 text-[#344D75]">{who}</p>
            <ul className="relative mt-8 grid gap-x-8 sm:grid-cols-2">{list.map((s) => <li key={s} className="border-t border-[#101D35]/15 py-3">{s}</li>)}</ul>
            <a href={`https://wa.me/919324161963?text=${encodeURIComponent("Hello ZAPP Digital, I need help with " + name + " marketing.")}`} target="_blank" rel="noopener noreferrer" className="relative mt-8 inline-block rounded-md bg-[#315EFB] px-6 py-3 font-semibold text-white">Discuss {name}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
