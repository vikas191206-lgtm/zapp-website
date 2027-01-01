import Link from "next/link";
import { services } from "./services-data";

export default function Services() {
  return (
    <section id="services" className="py-20 text-center">
      <h2 className="text-4xl font-bold">Our Services</h2>
      <p className="mt-4 text-[#515A69]">Smart Digital Solutions Designed to Grow Your Business.</p>
      <div className="mt-10 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-2xl border border-[#E5E2DA] bg-white p-6 transition hover:-translate-y-1 hover:border-[#1764F5] hover:shadow-sm">
            <span aria-hidden="true" className="text-3xl">{s.icon}</span>
            <h3 className="mt-3 text-xl font-semibold">{s.name}</h3>
            <p className="mt-2 text-[#515A69]">{s.short}</p>
            <ul className="mt-3 list-disc pl-5 text-sm">{s.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
            <p className="mt-4 font-semibold text-[#1764F5]">Learn More →</p>
          </Link>
        ))}
      </div>
      <p className="mt-10 text-[#515A69]">Every business has different requirements. Contact our team for a customized quotation.</p>
      <a href="#contact" className="mt-4 inline-block rounded-xl bg-[#1764F5] text-[#07162D] px-6 py-3 font-semibold">Request a Quote</a>
    </section>
  );
}
