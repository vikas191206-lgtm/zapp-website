"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";

const names = ["Real Estate", "E-commerce", "Fashion & Clothing", "Electronics", "Healthcare", "Education", "Restaurants & Food", "Travel & Tourism", "Automotive", "Beauty & Cosmetics", "Construction", "Finance", "Hospitality", "Local Businesses", "Startups"];

export default function IndustryCard() {
  const [name, setName] = useState(names[0]);
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#FFF4E5] p-6">
      <img src="/industry-building.jpg" alt="" className="absolute bottom-0 right-0 w-1/2 [mask-image:linear-gradient(to_right,transparent,black_35%)]" />
      <div className="relative">
        <p className="text-sm font-bold text-[#1764F5]">INDUSTRY EXPLORER</p>
        <h2 className="mt-2 text-3xl">Find Your Industry Solution</h2>
        <p className="mt-2 text-sm">Select your industry to see tailored digital marketing strategies and services.</p>
        <select aria-label="Industry" value={name} onChange={(e) => setName(e.target.value)} className="mt-5 w-3/5 rounded-xl border border-[#E5E2DA] bg-white p-3 font-semibold">{names.map((n) => <option key={n}>{n}</option>)}</select>
        <a href={`/industries#${encodeURIComponent(name)}`} className="mt-4 flex w-fit items-center gap-2 rounded-xl bg-[#1764F5] px-5 py-3 font-bold text-white">Explore Solutions <ArrowRight size={16} /></a>
      </div>
    </div>
  );
}
