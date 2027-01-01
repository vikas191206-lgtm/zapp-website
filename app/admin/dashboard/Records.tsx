"use client";
import { useEffect, useState } from "react";
import { button, db, field } from "../client";

type Item = { id: number; title: string; status: string; details: string; published: boolean };
const options: Record<string, string[]> = {
  customers: ["Lead", "Active", "Past"],
  projects: ["Planned", "Active", "Completed"],
  portfolio: ["Website", "Application", "Branding", "E-commerce", "AI Solutions"],
  blog: ["Draft", "Ready"],
};

export default function Records({ module }: { module: string }) {
  const [items, setItems] = useState<Item[]>([]);
  const [edit, setEdit] = useState<Item | null>(null);
  const [msg, setMsg] = useState("");
  const load = async () => {
    const { data, error } = await db.from("site_items").select("*").eq("module", module).order("id", { ascending: false });
    if (error) return setMsg("Could not load.");
    setItems(data as Item[]);
  };
  useEffect(() => { load(); }, [module]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const row = { module, title: d.get("title"), status: d.get("status"), details: d.get("details"), published: d.get("published") === "on" };
    const { error } = edit ? await db.from("site_items").update(row).eq("id", edit.id) : await db.from("site_items").insert(row);
    setMsg(error ? "Not saved." : "Saved.");
    if (error) return;
    form.reset(); setEdit(null); load();
  }
  async function remove(id: number) {
    if (!confirm("Delete permanently?")) return;
    const { error } = await db.from("site_items").delete().eq("id", id);
    setMsg(error ? "Not deleted." : "Deleted.");
    load();
  }

  return (
    <div>
      <form key={edit?.id ?? "new"} onSubmit={submit} className="space-y-3 rounded-xl bg-white p-4">
        <input name="title" required maxLength={150} aria-label="Name or title" placeholder={module === "customers" ? "Customer name" : "Title"} defaultValue={edit?.title} className={field} />
        <select name="status" aria-label="Status or category" defaultValue={edit?.status} className={field}>{options[module].map((o) => <option key={o}>{o}</option>)}</select>
        <textarea name="details" rows={3} maxLength={5000} aria-label="Details" placeholder="Details" defaultValue={edit?.details} className={field} />
        {module === "portfolio" && <label className="block"><input type="checkbox" name="published" defaultChecked={edit?.published} /> Publish on website</label>}
        <button className={button}>{edit ? "Save changes" : "Add"}</button>
        {edit && <button type="button" className="ml-3 underline" onClick={() => setEdit(null)}>Cancel</button>}
        <p aria-live="polite">{msg}</p>
      </form>
      {items.map((x) => (
        <div key={x.id} className="mt-3 rounded-xl bg-white p-4">
          <b>{x.title}</b> <span className="rounded-full bg-[#FFF4E5] px-3 py-1 text-sm">{x.status}{x.published ? " · Published" : ""}</span>
          <p className="mt-2 whitespace-pre-wrap">{x.details}</p>
          <button className="mr-4 underline" onClick={() => setEdit(x)}>Edit</button>
          <button className="text-red-700 underline" onClick={() => remove(x.id)}>Delete</button>
        </div>
      ))}
      {!items.length && <p className="mt-6">Nothing here yet. Use the form above to add your first entry.</p>}
    </div>
  );
}
