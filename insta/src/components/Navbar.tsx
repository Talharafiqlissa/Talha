"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  return (
    <header className="border-b sticky top-0 bg-white/70 backdrop-blur z-10">
      <div className="max-w-3xl mx-auto flex items-center justify-between p-3">
        <Link href="/" className="text-xl font-bold">Insta</Link>
        <nav className="flex items-center gap-3">
          <Link className={linkCls(pathname === "/")} href="/">Home</Link>
          {session?.user ? (
            <>
              <Link className={linkCls(pathname?.startsWith("/compose") ?? false)} href="/compose">New</Link>
              <Link className={linkCls(pathname?.startsWith("/u/") ?? false)} href={`/u/${session.user.name ?? "me"}`}>Profile</Link>
              <button onClick={() => signOut()} className="px-3 py-1 rounded border">Logout</button>
            </>
          ) : (
            <>
              <Link className={linkCls(pathname === "/login")} href="/login">Login</Link>
              <Link className={linkCls(pathname === "/register")} href="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

function linkCls(active: boolean) {
  return `px-3 py-1 rounded ${active ? "bg-black text-white" : "border"}`;
}
