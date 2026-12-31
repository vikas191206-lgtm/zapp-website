"use client";
import { useState } from "react";
import { button, db, field, shell } from "../client";

export default function Reset() {
  const [msg, setMsg] = useState("");
  return (
    <main className={shell + " grid place-items-center p-5"}>
      <form className="w-full max-w-sm space-y-4 rounded-xl bg-white p-8" onSubmit={async (e) => {
        e.preventDefault();
        const { error } = await db.auth.updateUser({ password: String(new FormData(e.currentTarget).get("password")) });
        setMsg(error ? "Link expired or password too weak." : "Password changed. You can now use the dashboard.");
      }}>
        <h1 className="text-2xl font-bold">Set a new password</h1>
        <input name="password" type="password" required minLength={10} aria-label="New password" className={field} />
        <button className={button}>Save</button>
        <p aria-live="polite">{msg}</p>
        <a href="/admin/dashboard" className="underline">Go to dashboard</a>
      </form>
    </main>
  );
}
