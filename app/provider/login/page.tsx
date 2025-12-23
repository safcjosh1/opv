"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProviderLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-md">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6] text-center">
            PROVIDER PORTAL
          </p>
          <h1 className="mt-5 font-serif text-4xl text-center">Sign in</h1>
          <p className="mt-3 text-sm text-[#D6CFC6] text-center">
            Access is granted to vetted OPV service partners.
          </p>

          <div className="mt-10 rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
            <label className="block text-xs tracking-wide text-[#B9B0A6]">
              Email
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="mt-2 w-full rounded-2xl bg-black/25 px-4 py-3 text-sm outline-none ring-1 ring-white/10 placeholder:text-[#B9B0A6] focus:ring-white/20"
            />

            <label className="mt-6 block text-xs tracking-wide text-[#B9B0A6]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-2 w-full rounded-2xl bg-black/25 px-4 py-3 text-sm outline-none ring-1 ring-white/10 placeholder:text-[#B9B0A6] focus:ring-white/20"
            />

            <button
              onClick={() => router.push("/provider/dashboard")}
              className="mt-7 w-full rounded-2xl bg-[#EEE6DB] py-3 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition"
            >
              Sign in
            </button>

            <div className="mt-7 flex items-center justify-between text-xs text-[#B9B0A6]">
              <span>Need access?</span>
              <Link
                href="/services"
                className="hover:text-[#ECE7DF] transition no-underline"
              >
                Apply via OPV
              </Link>
            </div>
          </div>

          <p className="mt-6 text-xs text-[#B9B0A6] text-center">
            This is a frontend-only preview. Authentication will be added later.
          </p>
        </div>
      </div>
    </main>
  );
}
