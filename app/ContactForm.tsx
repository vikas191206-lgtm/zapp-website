"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient("https://tjjebnsmxrlnmvyocdoo.supabase.co", "sb_publishable_VdQM9sjzAcPGn0eE5qxnvQ_3LXxdSVK");
const box = "w-full rounded-lg border border-[#E5E2DA] bg-white p-4 text-[#20242C]";
const services = ["Website Development", "Web Application Development", "E-commerce Development", "SEO Optimization", "Digital Marketing", "Social Media Management", "Branding & Graphic Design", "UI/UX Design", "AI Integration & Automation", "Other"];
const budgets = ["Not sure yet", "Under ₹10,000", "₹10,000 to ₹25,000", "₹25,000 to ₹50,000", "Above ₹50,000"];

const mobile = (value: string) => {
  const d = value.replace(/[\s-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0)/, "");
  return /^[6-9]\d{9}$/.test(d) ? "+91" + d : "";
};

export default function ContactForm({ service = "" }: { service?: string }) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [link, setLink] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setLink("");
    if (d.website) return;
    const phone = mobile(d.phone);
    const whatsapp = d.whatsapp ? mobile(d.whatsapp) : "";
    if (!phone || (d.whatsapp && !whatsapp)) return setStatus("Enter a valid 10-digit Indian mobile number.");
    const ref = "ZA-" + crypto.randomUUID().slice(0, 8).toUpperCase();
    setSending(true);
    setStatus("");
    const { error } = await supabase.from("contact_messages").insert({
      name: d.name, email: d.email, phone, whatsapp: whatsapp || null,
      company: d.company || null, service: d.service, budget: d.budget, message: d.message, ref,
    });
    setSending(false);
    if (error) return setStatus("Message not sent. Please try again or use WhatsApp.");
    setStatus(`Message received. Your reference is ${ref}.`);
    setLink(`https://wa.me/919324161963?text=${encodeURIComponent(`Hi ZAPP Digital, my enquiry reference is ${ref} (${d.service}).`)}`);
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-4 text-left">
      <input name="name" required maxLength={100} aria-label="Full name" placeholder="Full name" className={box} />
      <input name="email" type="email" required maxLength={200} aria-label="Email" placeholder="Email" className={box} />
      <input name="phone" type="tel" inputMode="tel" required maxLength={16} aria-label="Phone number" placeholder="+91 mobile number" className={box} />
      <input name="whatsapp" type="tel" inputMode="tel" maxLength={16} aria-label="WhatsApp number" placeholder="WhatsApp number, if different" className={box} />
      <input name="company" maxLength={100} aria-label="Business name" placeholder="Business name (optional)" className={box} />
      <select name="service" required aria-label="Service" defaultValue={service} className={box}>
        <option value="" disabled>Select a service</option>
        {services.map((s) => <option key={s}>{s}</option>)}
      </select>
      <select name="budget" aria-label="Project budget" className={box}>{budgets.map((b) => <option key={b}>{b}</option>)}</select>
      <textarea name="message" required maxLength={2000} rows={4} aria-label="Project description" placeholder="Tell us about your project" className={box} />
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <p className="text-sm text-[#6F7480]">We use these details to reply to you. Read our <a href="/privacy-policy" className="underline">Privacy Policy</a>.</p>
      <button disabled={sending} className="rounded-full bg-[#344D75] text-[#101D35] p-4 font-semibold disabled:opacity-50">{sending ? "Sending..." : "Send Project Enquiry"}</button>
      <p aria-live="polite" className="text-center">{status}</p>
      {link && <a href={link} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] p-4 text-center font-semibold text-black">Continue on WhatsApp</a>}
    </form>
  );
}

