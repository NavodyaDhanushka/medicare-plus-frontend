"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const user = await login(email, password);
      const dest =
        user.role === "admin"
          ? "/dashboard/admin"
          : user.role === "doctor"
          ? "/dashboard/doctor"
          : "/dashboard/patient";
      router.push(dest);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not log in");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-md flex-col px-5 py-16">
      <h1 className="text-2xl font-bold text-ink">Welcome back</h1>
      <p className="mt-1 text-sm text-ink/60">
        Log in to manage your appointments and records.
      </p>

      <form onSubmit={handleSubmit} className="card mt-6 space-y-4 p-6">
        {error && (
          <p className="rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral-dark">
            {error}
          </p>
        )}
        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-primary w-full" disabled={busy}>
          {busy ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-ink/60">
        New here?{" "}
        <Link href="/register" className="font-semibold text-teal">
          Create an account
        </Link>
      </p>

      <div className="mt-6 rounded-xl bg-teal-soft p-4 text-xs text-teal-dark">
        <p className="font-semibold">Demo logins (password: password123)</p>
        <p className="mt-1">admin@medicareplus.com · doctor@medicareplus.com · patient@medicareplus.com</p>
      </div>
    </div>
  );
}
