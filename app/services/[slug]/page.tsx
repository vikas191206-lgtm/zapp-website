import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ContactForm from "../../ContactForm";
import { services } from "../../services-data";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

const Block = ({ title, text, list }: { title: string; text?: string; list?: string[] }) => (
  <section className="mt-6 rounded-2xl border border-[#E5E2DA] bg-white p-6">
    <h2 className="text-xl font-semibold text-[#1764F5]">{title}</h2>
    {text && <p className="mt-2 text-[#515A69]">{text}</p>}
    {list && <ul className="mt-2 list-disc pl-5 text-[#515A69]">{list.map((i) => <li key={i}>{i}</li>)}</ul>}
  </section>
);

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <h1 className="mt-8 text-4xl font-bold">{s.name}</h1>
      <p className="mt-3 text-lg text-[#515A69]">{s.short}</p>
      <Block title="What is this service?" text={s.what} />
      <Block title="Why does your business need it?" text={s.why} />
      <Block title="Problems it solves" list={s.problems} />
      <Block title="What ZAPP Digital provides" list={s.provide} />
      <Block title="Business benefits" list={s.benefits} />
      <Block title="Who should choose it?" text={s.best} />
      <Block title="Our process" list={["Discovery", "Strategy", "Design", "Development", "Testing", "Launch", "Support as agreed"]} />
      <Block title="Deliverables" list={s.deliver} />
      <Block title="FAQ" text={`${s.q} ${s.a}`} />
      <h2 className="mt-10 text-xl font-semibold">Related services</h2>
      <div className="mt-3 flex flex-wrap gap-3">
        {services.filter((x) => s.related.includes(x.slug)).map((x) => (
          <Link key={x.slug} href={`/services/${x.slug}`} className="rounded-full border border-[#E5E2DA] px-4 py-2">{x.name}</Link>
        ))}
      </div>
      <section className="mt-12 text-center">
        <h2 className="text-3xl font-bold">{s.cta}</h2>
        <p className="mt-2 text-[#515A69]">Every business has different requirements. Ask for a customized quotation.</p>
        <ContactForm service={s.name} />
        <a href={`https://wa.me/919324161963?text=${encodeURIComponent("Hi ZAPP Digital, I need help with " + s.name)}`} target="_blank" rel="noopener noreferrer" className="inline-block rounded-xl bg-[#25D366] px-5 py-3 font-semibold text-black">Chat on WhatsApp</a>
      </section>
    </>
  );
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="min-h-screen bg-[#FFF4E5] px-5 py-8 text-[#07162D]">
      <div className="mx-auto max-w-3xl">
        <Link href="/services" className="text-[#1764F5]">← All services</Link>
        <Suspense fallback={<p className="mt-8">Loading...</p>}>
          <Detail params={params} />
        </Suspense>
      </div>
    </main>
  );
}
