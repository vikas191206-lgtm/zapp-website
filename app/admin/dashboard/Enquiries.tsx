"use client";
import { useEffect, useState } from "react";
import { button, db, field } from "../client";

type Row = { id: number; created_at: string; name: string; email: string; phone: string | null; company: string | null; service: string | null; budget: string | null; message: string; ref: string | null; status: string; notes: string | null };
const statuses = ["New", "Contacted", "In Discussion", "Proposal Sent", "Converted", "Closed"];

export default function Enquiries() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [msg, setMsg] = useState("");

  async function load() {
    const { data, error } = await db.from("contact_messages").select("*").order("created_at", { ascending: false });
    if (error) return setMsg("Could not load enquiries.");
    setRows(data as Row[]);
  }
  useEffect(() => { load(); }, []);

  async function save(id: number, change: Partial<Row>) {
    const { error } = await db.from("contact_messages").update(change).eq("id", id);
    setMsg(error ? "Not saved." : "Saved.");
    if (!error) load();
  }
  async function remove(id: number) {
    if (!confirm("Delete this enquiry permanently?")) return;
    const { error } = await db.from("contact_messages").delete().eq("id", id);
    setMsg(error ? "Not deleted." : "Deleted.");
    if (!error) load();
  }

  if (!rows) return <p>{msg || "Loading..."}</p>;
  const list = rows.filter((r) => (status === "All" || r.status === status) && [r.name, r.email, r.phone, r.service, r.ref, r.message].join(" ").toLowerCase().includes(q.toLowerCase()));
  const csv = () => {
    const keys = ["created_at", "ref", "name", "email", "phone", "company", "service", "budget", "message", "status", "notes"] as const;
    const cell = (v: unknown) => `"${String(v ?? "").replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([[keys.join(","), ...list.map((r) => keys.map((k) => cell(r[k])).join(","))].join("\n")], { type: "text/csv" }));
    a.download = "enquiries.csv";
    a.click();
  };

  return (
      <div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {["Total", "New", "Contacted", "Converted"].map((s) => <div key={s} className="rounded-xl bg-white p-4"><p className="text-3xl font-bold">{s === "Total" ? rows.length : rows.filter((r) => r.status === s).length}</p><p className="text-sm text-[#666B75]">{s}</p></div>)}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <input aria-label="Search" placeholder="Search name, phone, service" className={field + " max-w-xs"} value={q} onChange={(e) => setQ(e.target.value)} />
          <select aria-label="Status filter" className={field + " max-w-44"} value={status} onChange={(e) => setStatus(e.target.value)}>{["All", ...statuses].map((s) => <option key={s}>{s}</option>)}</select>
          <button className={button} onClick={csv}>Export CSV</button>
        </div>
        <p aria-live="polite" className="mt-3 text-sm">{msg}</p>
        {list.map((r) => (
          <details key={r.id} className="mt-3 rounded-xl bg-white p-4">
            <summary className="cursor-pointer"><b>{r.name}</b> · {r.service ?? "General"} · {r.status} · {new Date(r.created_at).toLocaleDateString("en-IN")}</summary>
            <p className="mt-3 text-sm">{r.ref} · {r.email} · {r.phone} · {r.company} · {r.budget}</p>
            <p className="mt-3 whitespace-pre-wrap">{r.message}</p>
            <select aria-label="Status" className={field + " mt-3"} value={r.status} onChange={(e) => save(r.id, { status: e.target.value })}>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
            <textarea aria-label="Internal notes" placeholder="Internal notes (saved when you click outside)" className={field + " mt-3"} defaultValue={r.notes ?? ""} onBlur={(e) => e.target.value !== (r.notes ?? "") && save(r.id, { notes: e.target.value })} />
            <button className="mt-2 text-red-700 underline" onClick={() => remove(r.id)}>Delete</button>
          </details>
        ))}
        {!list.length && <p className="mt-6">No enquiries found.</p>}
      </div>
  );
}
