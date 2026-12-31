"use client";
import { useEffect, useState } from "react";
import { Briefcase, ExternalLink, FileText, FolderKanban, Images, LayoutDashboard, LogOut, Mail, PenLine, Users } from "lucide-react";
import { button, db, field, shell } from "../client";
import Enquiries from "./Enquiries";
import Records from "./Records";

const tabs = [["dashboard", "Dashboard", LayoutDashboard], ["enquiries", "Enquiries & Messages", Mail], ["customers", "Customers", Users], ["projects", "Projects", FolderKanban], ["portfolio", "Portfolio", Images], ["blog", "Blog Drafts", FileText], ["content", "Website Content", PenLine], ["settings", "Admin Settings", Briefcase]] as const;

type E = { id: number; name: string; status: string; service: string | null };
type I = { id: number; module: string; title: string; status: string };

function Overview() {
  const [e, setE] = useState<E[]>([]);
  const [i, setI] = useState<I[]>([]);
  useEffect(() => {
    db.from("contact_messages").select("id,name,status,service").order("id", { ascending: false }).then((r) => setE((r.data ?? []) as E[]));
    db.from("site_items").select("id,module,title,status").order("id", { ascending: false }).then((r) => setI((r.data ?? []) as I[]));
  }, []);
  const count = (s: string) => e.filter((x) => x.status === s).length;
  const projects = i.filter((x) => x.module === "projects");
  const stats = [["Total enquiries", e.length], ["New", count("New")], ["Contacted", count("Contacted")], ["Converted", count("Converted")], ["Customers", i.filter((x) => x.module === "customers").length], ["Active projects", projects.filter((x) => x.status === "Active").length], ["Completed projects", projects.filter((x) => x.status === "Completed").length]];
  const recent = (title: string, rows: string[]) => <div className="rounded-xl bg-white p-4"><h2 className="font-bold">{title}</h2>{rows.map((r, n) => <p key={n} className="mt-2 border-t border-[#E5E2DA] pt-2">{r}</p>)}{!rows.length && <p className="mt-2">Nothing yet.</p>}</div>;
  return (
    <>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{stats.map(([n, v]) => <div key={n} className="rounded-xl bg-white p-4"><p className="text-3xl font-bold">{v}</p><p className="text-sm text-[#666B75]">{n}</p></div>)}</div>
      <div className="mt-4 rounded-xl bg-white p-4"><h2 className="font-bold">Enquiries by status</h2>{["New", "Contacted", "In Discussion", "Proposal Sent", "Converted", "Closed"].map((s) => <div key={s} className="mt-2 flex items-center gap-3 text-sm"><span className="w-28">{s}</span><div className="h-3 rounded bg-[#315EFB]" style={{ width: `${e.length ? (count(s) / e.length) * 60 : 0}%` }} />{count(s)}</div>)}</div>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">{recent("Recent enquiries", e.slice(0, 5).map((x) => `${x.name} · ${x.service ?? "General"} · ${x.status}`))}{recent("Recent projects", projects.slice(0, 5).map((x) => `${x.title} · ${x.status}`))}</div>
    </>
  );
}

function Content() {
  const [msg, setMsg] = useState("");
  return (
    <form className="space-y-3 rounded-xl bg-white p-4" onSubmit={async (ev) => {
      ev.preventDefault();
      const d = new FormData(ev.currentTarget);
      const rows = ["hero_title", "hero_text"].filter((k) => d.get(k)).map((k) => ({ module: "content", title: k, details: d.get(k), published: true }));
      for (const row of rows) {
        const del = await db.from("site_items").delete().eq("module", "content").eq("title", row.title);
        const ins = await db.from("site_items").insert(row);
        if (del.error || ins.error) return setMsg("Not saved.");
      }
      setMsg("Saved. Refresh the home page to see it.");
    }}>
      <input name="hero_title" maxLength={150} aria-label="Homepage heading" placeholder="New homepage heading (leave empty to keep)" className={field} />
      <textarea name="hero_text" maxLength={400} aria-label="Homepage description" placeholder="New homepage description (leave empty to keep)" className={field} />
      <button className={button}>Save</button><p aria-live="polite">{msg}</p>
    </form>
  );
}

export default function Dashboard() {
  const [ok, setOk] = useState(false);
  const [tab, setTab] = useState("dashboard");
  useEffect(() => {
    if (location.hash) setTab(location.hash.slice(1));
    db.rpc("is_admin").then(async ({ data }) => {
      if (data === true) return setOk(true);
      await db.auth.signOut(); location.replace("/admin/login");
    });
  }, []);
  if (!ok) return <main className={shell + " p-8"}>Checking access...</main>;
  const item = "flex items-center gap-3 rounded-md px-3 py-2 text-sm";
  return (
    <main className={shell + " md:grid md:grid-cols-[15rem_1fr]"}>
      <aside className="flex flex-wrap gap-1 bg-[#101D35] p-4 text-white md:flex-col md:flex-nowrap">
        <p className="mb-3 w-full font-bold">ZAPP DIGITAL</p>
        {tabs.map(([id, name, Icon]) => <button key={id} onClick={() => { setTab(id); location.hash = id; }} className={`${item} ${tab === id ? "bg-[#315EFB]" : ""}`}><Icon size={18} />{name}</button>)}
        <a href="/" target="_blank" className={item}><ExternalLink size={18} />View Website</a>
        <button className={item} onClick={async () => { await db.auth.signOut(); location.replace("/admin/login"); }}><LogOut size={18} />Logout</button>
      </aside>
      <section className="p-6">
        <h1 className="mb-5 text-3xl font-bold">{tabs.find((t) => t[0] === tab)?.[1]}</h1>
        {tab === "dashboard" && <Overview />}
        {tab === "enquiries" && <Enquiries />}
        {["customers", "projects", "portfolio", "blog"].includes(tab) && <Records key={tab} module={tab} />}
        {tab === "content" && <Content />}
        {tab === "settings" && <a href="/admin/reset" className="underline">Change password</a>}
      </section>
    </main>
  );
}
