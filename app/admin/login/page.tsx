"use client";
import { useState } from "react";
import { button, db, field, shell } from "../client";

export default function Login() {
  const [msg, setMsg] = useState("");
  const [email, setEmail] = useState("");
  async function login(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = String(new FormData(e.currentTarget).get("password"));
    const { error } = await db.auth.signInWithPassword({ email, password });
    if (error) return setMsg("Wrong email or password.");
    location.href = "/admin/dashboard";
  }
  async function forgot() {
    if (!email) return setMsg("Enter your email first.");
    const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: location.origin + "/admin/reset" });
    setMsg(error ? "Could not send the email. Try again later." : "If this account exists, a reset link has been sent.");
  }
  return (
    <main className={shell + " grid place-items-center p-5"}>
      <form onSubmit={login} className="w-full max-w-sm space-y-4 rounded-xl bg-white p-8">
        <h1 className="text-2xl font-bold">ZAPP Digital Admin</h1>
        <input type="email" required aria-label="Email" placeholder="Email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} />
        <input name="password" type="password" required aria-label="Password" placeholder="Password" className={field} />
        <button className={button + " w-full"}>Log in</button>
        <button type="button" onClick={forgot} className="text-sm underline">Forgot password?</button>
        <p aria-live="polite">{msg}</p>
      </form>
    </main>
  );
}
