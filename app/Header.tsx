"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [dbConfigured, setDbConfigured] = useState(true);

  useEffect(() => {
    const databaseUrl = process.env.NEXT_PUBLIC_DATABASE_URL;
    if (!databaseUrl || databaseUrl === "prisma+postgres://accelerate.prisma-data.net/?api_key=API_KEY") {
      setDbConfigured(false);
    }
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/85 px-6 py-4 shadow-lg backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
        <Link href="/" className="text-2xl font-black text-white transition hover:text-blue-300">
          tggff_off TV
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-sm font-medium text-blue-100">
          <Link href="/videos" className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-white">
            Vidéos
          </Link>
          <Link href="/community" className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-white">
            Communauté
          </Link>
          <Link href="/about" className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-white">
            À propos
          </Link>
          <Link href="/contact" className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-white">
            Contact
          </Link>

          {dbConfigured && (
            <>
              <Link href="/posts" className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-white">
                News
              </Link>
              <Link href="/posts/new" className="rounded-lg px-3 py-2 transition hover:bg-white/10 hover:text-white">
                Nouveau post
              </Link>
              <Link
                href="/users/new"
                className="rounded-lg bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
              >
                Nouvel utilisateur
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
