"use client";
import { useEffect, useState } from "react";

type V = Record<string, string>;
type Tool = { cat: string; name: string; info: string; fields: string[]; run: (v: V) => string };

const tag = (s: string) => "#" + s.replace(/[^\p{L}\p{N}]/gu, "");
const num = (s: string) => {
  const n = Number(s);
  if (!(n > 0)) throw new Error("Enter numbers greater than 0.");
  return n;
};
const hsl = (h: number, l: number) => {
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const c = l - 0.7 * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    return Math.round(c * 255).toString(16).padStart(2, "0");
  };
  return "#" + f(0) + f(8) + f(4);
};

const tools: Tool[] = [
  { cat: "Website Development", name: "Website Project Brief", info: "Turn your idea into a clear project brief.",
    fields: ["Business name", "Business type", "Pages needed", "Features needed", "Target audience"],
    run: (v) => `WEBSITE PROJECT BRIEF\n\nBusiness: ${v["Business name"]} (${v["Business type"]})\nAudience: ${v["Target audience"]}\nPages: ${v["Pages needed"]}\nFeatures: ${v["Features needed"]}\n\nLaunch checks: mobile layout, forms, speed, SEO, security.` },
  { cat: "SEO", name: "SEO Meta Generator", info: "Draft a title, description and keywords.",
    fields: ["Website name", "Main keyword", "City", "What you offer"],
    run: (v) => `Title: ${v["Main keyword"]} in ${v["City"]} | ${v["Website name"]}\n\nDescription: ${v["Website name"]} offers ${v["What you offer"]} in ${v["City"]}. Contact us to know more.\n\nKeyword ideas:\n- ${v["Main keyword"]} in ${v["City"]}\n- best ${v["Main keyword"]}\n- ${v["Main keyword"]} near me\n- ${v["Main keyword"]} price\n\nThese are drafts, not a website audit.` },
  { cat: "Digital Marketing", name: "Ad Budget Calculator", info: "Estimate clicks and leads from your own numbers.",
    fields: ["Total budget (₹)", "Campaign days", "Cost per click (₹)", "Lead rate (%)"],
    run: (v) => {
      const b = num(v["Total budget (₹)"]), d = num(v["Campaign days"]), c = num(v["Cost per click (₹)"]), r = num(v["Lead rate (%)"]);
      const clicks = b / c, leads = (clicks * r) / 100;
      return `Daily budget: ₹${(b / d).toFixed(2)}\nEstimated clicks: ${Math.floor(clicks)}\nEstimated leads: ${leads.toFixed(1)}\nCost per lead: ₹${(b / leads).toFixed(2)}\n\nEstimate only. Real results can differ.`;
    } },
  { cat: "Social Media", name: "Caption and Hashtags", info: "Ready-to-edit captions from a template.",
    fields: ["Topic", "Business name", "City"],
    run: (v) => `1. ${v["Topic"]} is here at ${v["Business name"]}! Message us today.\n\n2. Looking for ${v["Topic"]} in ${v["City"]}? ${v["Business name"]} can help.\n\n3. Have a question about ${v["Topic"]}? Ask us in the comments.\n\n${[v["Topic"], v["Business name"], v["City"], v["Topic"] + v["City"]].map(tag).join(" ")}` },
  { cat: "Branding & Design", name: "Color Palette Generator", info: "Get matching colors with HEX codes.", fields: [],
    run: () => {
      const h = Math.floor(Math.random() * 360);
      return `Primary: ${hsl(h, 0.5)}\nSecondary: ${hsl((h + 30) % 360, 0.35)}\nAccent: ${hsl((h + 180) % 360, 0.55)}\nDark: ${hsl(h, 0.1)}\nLight: ${hsl(h, 0.95)}`;
    } },
  { cat: "AI Integration", name: "Automation Planner", info: "Plan how to automate a repeated task.",
    fields: ["Repeated task", "Times per week", "Minutes each time"],
    run: (v) => `Task: ${v["Repeated task"]}\nTime spent now: about ${((num(v["Times per week"]) * num(v["Minutes each time"])) / 60).toFixed(1)} hours a week\n\nPlan:\n1. Write down each step of the task.\n2. Choose which steps follow fixed rules.\n3. Automate one step and test it.\n4. Keep a person checking the output.` },
];

export default function Toolkit() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Tool | null>(null);
  const [v, setV] = useState<V>({});
  const [out, setOut] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const t = tools.find((x) => x.cat === decodeURIComponent(location.hash.slice(1)));
    if (t) setOpen(t);
  }, []);

  const reset = () => { setV({}); setOut(""); setMsg(""); };
  const list = tools.filter((t) => (cat === "All" || t.cat === cat) && (t.name + t.cat).toLowerCase().includes(q.toLowerCase()));
  const btn = "rounded-xl border border-[#E5E2DA] px-4 py-2";
  const box = "w-full rounded-xl bg-white p-3";

  return (
    <main className="min-h-screen bg-[#FFF4E5] px-5 py-8 text-[#07162D]">
      <div className="mx-auto max-w-5xl">
        <a href="/" className="text-[#1764F5]">← Home</a>
        <h1 className="mt-6 text-4xl font-bold">ZAPP DIGITAL TOOLKIT</h1>
        <p className="mt-3 text-[#515A69]">Powerful Digital Tools to Build, Grow and Automate Your Business.</p>

        {open ? (
          <section className="mt-8 rounded-3xl border border-[#1764F5]/30 bg-white p-6">
            <button className={btn} onClick={() => { setOpen(null); reset(); }}>← All tools</button>
            <h2 className="mt-5 text-2xl font-bold">{open.name}</h2>
            <p className="text-[#515A69]">{open.info}</p>
            <form className="mt-5 space-y-3" onSubmit={(e) => {
              e.preventDefault();
              setMsg("");
              try {
                if (open.fields.some((f) => !v[f]?.trim())) throw new Error("Please fill all fields.");
                setOut(open.run(v));
              } catch (err) { setOut(""); setMsg((err as Error).message); }
            }}>
              {open.fields.map((f) => (
                <label key={f} className="block text-sm">{f}
                  <input className={box} value={v[f] ?? ""} maxLength={200} onChange={(e) => setV({ ...v, [f]: e.target.value })} />
                </label>
              ))}
              <div className="flex gap-3">
                <button className="rounded-xl bg-[#1764F5] text-[#07162D] px-5 py-2 font-semibold">Generate</button>
                <button type="button" className={btn} onClick={reset}>Reset</button>
              </div>
            </form>
            <p aria-live="polite" className="mt-3 text-[#1764F5]">{msg}</p>
            {out && (
              <div className="mt-4">
                <div className="mb-3 flex gap-2">{out.match(/#[0-9a-f]{6}\b/g)?.map((c, i) => <span key={i} title={c} className="h-12 w-12 rounded-lg border border-[#E5E2DA]" style={{ background: c }} />)}</div>
                <textarea aria-label="Result" className={box} rows={12} value={out} onChange={(e) => setOut(e.target.value)} />
                <div className="mt-3 flex gap-3">
                  <button className={btn} onClick={() => navigator.clipboard.writeText(out).then(() => setMsg("Copied."), () => setMsg("Copy failed."))}>Copy</button>
                  <a className={btn} download="zapp-result.txt" href={"data:text/plain;charset=utf-8," + encodeURIComponent(out)}>Download</a>
                </div>
              </div>
            )}
          </section>
        ) : (
          <>
            <input aria-label="Search tools" placeholder="Search tools" className={box + " mt-8"} value={q} onChange={(e) => setQ(e.target.value)} />
            <div className="mt-4 flex flex-wrap gap-2">
              {["All", ...tools.map((t) => t.cat)].map((c) => (
                <button key={c} onClick={() => setCat(c)} className={btn + (cat === c ? " bg-[#1764F5] text-[#07162D]" : "")}>{c}</button>
              ))}
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((t) => (
                <button key={t.name} onClick={() => setOpen(t)} className="rounded-2xl border border-[#E5E2DA] bg-white p-5 text-left hover:border-[#1764F5]">
                  <span className="text-xs text-[#1764F5]">{t.cat}</span>
                  <span className="mt-2 block text-lg font-semibold">{t.name}</span>
                  <span className="mt-1 block text-sm text-[#515A69]">{t.info}</span>
                </button>
              ))}
            </div>
            {!list.length && <p className="mt-6">No tools found.</p>}
          </>
        )}
      </div>
    </main>
  );
}
