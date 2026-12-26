"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  "https://tjjebnsmxrlnmvyocdoo.supabase.co",
  "sb_publishable_VdQM9sjzAcPGn0eE5qxnvQ_3LXxdSVKsb_publishable_VdQM9sjzAcPGn0eE5qxnvQ_3LXxdSVK"
);

const box = "rounded-xl bg-[#101A30] p-4";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setSending(true);
    setStatus("");
    const { error } = await supabase.from("contact_messages").insert(data);
    setSending(false);
    if (error) {
      setStatus("Message nahi gaya. Dobara try karo.");
    } else {
      setStatus("Message mil gaya. Dhanyavaad!");
      form.reset();
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-4">
      <input name="name" required maxLength={100} aria-label="Naam" placeholder="Tumhara naam" className={box} />
      <input name="email" type="email" required maxLength={200} aria-label="Email" placeholder="Email" className={box} />
      <textarea name="message" required maxLength={2000} rows={4} aria-label="Message" placeholder="Apna kaam batao" className={box} />
      <button disabled={sending} className="rounded-full bg-[#2563EB] p-4 font-semibold disabled:opacity-50">
        {sending ? "Bhej rahe hain..." : "Message bhejo"}
      </button>
      <p aria-live="polite">{status}</p>
    </form>
  );
}
