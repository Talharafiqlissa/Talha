"use client";

import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn("credentials", {
      redirect: false,
      usernameOrEmail,
      password,
    });
    if (res?.error) setError("Invalid credentials");
    if (res?.ok) window.location.href = "/";
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-sm space-y-4 bg-white/5 p-6 rounded border"
      >
        <h1 className="text-xl font-semibold">Login</h1>
        <input
          className="w-full border rounded px-3 py-2 bg-transparent"
          placeholder="Username or email"
          value={usernameOrEmail}
          onChange={(e) => setUsernameOrEmail(e.target.value)}
        />
        <input
          className="w-full border rounded px-3 py-2 bg-transparent"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button className="w-full bg-blue-600 text-white rounded py-2">Log in</button>
        <p className="text-sm">
          Don&apos;t have an account? <Link className="underline" href="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}
