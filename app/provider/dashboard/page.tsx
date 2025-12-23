"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Post = {
  id: number;
  title: string;
  body: string;
  createdAt: string;
};

type Job = {
  id: string;
  service: string;
  location: string;
  amount: number;
  status: "Paid" | "Pending";
  date: string;
};

function formatGBP(n: number) {
  return n.toLocaleString("en-GB", { style: "currency", currency: "GBP" });
}

export default function ProviderDashboardPage() {
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      title: "Same-day availability",
      body: "Two slots available in Manchester city centre. Discreet service, premium finish.",
      createdAt: "Today",
    },
  ]);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const jobs: Job[] = [
    { id: "JOB-1041", service: "Deep clean (2-bed)", location: "Manchester · Spinningfields", amount: 180, status: "Paid", date: "14 Dec" },
    { id: "JOB-1046", service: "Turnaround clean", location: "Manchester · Deansgate", amount: 120, status: "Paid", date: "16 Dec" },
    { id: "JOB-1052", service: "Post-event reset", location: "Salford · MediaCityUK", amount: 240, status: "Pending", date: "18 Dec" },
  ];

  const earnings = useMemo(() => {
    const paid = jobs.filter((j) => j.status === "Paid").reduce((a, b) => a + b.amount, 0);
    const pending = jobs.filter((j) => j.status === "Pending").reduce((a, b) => a + b.amount, 0);
    const thisMonth = paid + pending; // frontend-only approximation
    return { paid, pending, thisMonth };
  }, [jobs]);

  return (
    <main className="py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-2">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">PROVIDER PORTAL</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-4xl">Elite Cleaning Services</h1>
              <p className="mt-2 text-sm text-[#D6CFC6]">
                Dashboard preview · ratings, posts, and earnings (frontend only)
              </p>
            </div>

            <Link
              href="/services"
              className="rounded-2xl bg-white/10 px-5 py-3 text-sm text-[#ECE7DF] hover:bg-white/15 transition no-underline"
            >
              Back to Services
            </Link>
          </div>
        </div>

        {/* Summary row */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="rounded-[28px] bg-white/5 p-8 ring-1 ring-white/10">
            <p className="text-xs tracking-wide text-[#B9B0A6]">RATING</p>
            <p className="mt-3 font-serif text-3xl">4.8</p>
            <p className="mt-2 text-sm text-[#D6CFC6]">112 reviews</p>
          </div>

          <div className="rounded-[28px] bg-white/5 p-8 ring-1 ring-white/10">
            <p className="text-xs tracking-wide text-[#B9B0A6]">EARNED (PAID)</p>
            <p className="mt-3 font-serif text-3xl">{formatGBP(earnings.paid)}</p>
            <p className="mt-2 text-sm text-[#D6CFC6]">Completed jobs paid out</p>
          </div>

          <div className="rounded-[28px] bg-white/5 p-8 ring-1 ring-white/10">
            <p className="text-xs tracking-wide text-[#B9B0A6]">PENDING</p>
            <p className="mt-3 font-serif text-3xl">{formatGBP(earnings.pending)}</p>
            <p className="mt-2 text-sm text-[#D6CFC6]">Awaiting completion window</p>
          </div>
        </div>

        {/* Earnings + Payouts */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">EARNINGS</p>
                <h2 className="mt-3 font-serif text-3xl">Recent jobs</h2>
              </div>
              <p className="text-sm text-[#D6CFC6]">
                This month: <span className="text-[#E2D5C6]">{formatGBP(earnings.thisMonth)}</span>
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {jobs.map((j) => (
                <div key={j.id} className="rounded-2xl bg-black/25 p-5 ring-1 ring-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-serif text-lg">{j.service}</p>
                      <p className="mt-1 text-xs text-[#B9B0A6]">{j.location}</p>
                    </div>

                    <div className="text-right">
                      <p className="text-sm text-[#D6CFC6]">{formatGBP(j.amount)}</p>
                      <p className="mt-1 text-xs text-[#B9B0A6]">{j.date} · {j.status}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <span
                      className={
                        "inline-flex rounded-full px-2.5 py-1 text-[10px] font-medium " +
                        (j.status === "Paid"
                          ? "bg-[#EEE6DB] text-[#0C0B09]"
                          : "bg-white/10 text-[#ECE7DF] ring-1 ring-white/15")
                      }
                    >
                      {j.status}
                    </span>

                    <button className="text-xs text-[#B9B0A6] hover:text-[#ECE7DF] transition">
                      View details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
            <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">PAYOUTS</p>
            <h2 className="mt-3 font-serif text-3xl">Bank details</h2>
            <p className="mt-3 text-sm text-[#D6CFC6]">
              Payouts will be automated later. For now this is a UI placeholder.
            </p>

            <div className="mt-7 space-y-3">
              <div className="rounded-2xl bg-black/25 p-4 ring-1 ring-white/10">
                <p className="text-xs text-[#B9B0A6]">Account</p>
                <p className="mt-1 text-sm">•••• •••• •••• 2041</p>
              </div>
              <div className="rounded-2xl bg-black/25 p-4 ring-1 ring-white/10">
                <p className="text-xs text-[#B9B0A6]">Sort code</p>
                <p className="mt-1 text-sm">••-••-••</p>
              </div>
            </div>

            <button className="mt-7 w-full rounded-2xl bg-[#EEE6DB] py-3 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition">
              Request payout
            </button>

            <p className="mt-4 text-xs text-[#B9B0A6]">
              Minimum threshold and verification checks will be enforced later.
            </p>
          </div>
        </div>

        {/* Posts */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
            <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">UPDATES</p>
            <h2 className="mt-3 font-serif text-3xl">Posts</h2>
            <p className="mt-3 text-sm text-[#D6CFC6]">
              Post availability, service notes and premium offers.
            </p>

            <div className="mt-8 space-y-4">
              {posts.map((p) => (
                <div key={p.id} className="rounded-2xl bg-black/25 p-5 ring-1 ring-white/10">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-serif text-lg">{p.title}</p>
                      <p className="mt-2 text-sm text-[#D6CFC6]">{p.body}</p>
                      <p className="mt-3 text-xs text-[#B9B0A6]">{p.createdAt}</p>
                    </div>
                    <button
                      onClick={() => setPosts(posts.filter((x) => x.id !== p.id))}
                      className="text-xs text-[#B9B0A6] hover:text-[#ECE7DF] transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
            <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">NEW POST</p>
            <h2 className="mt-3 font-serif text-3xl">Create</h2>

            <div className="mt-7 space-y-4">
              <div>
                <p className="text-xs text-[#B9B0A6]">Title</p>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Weekend availability"
                  className="mt-2 w-full rounded-2xl bg-black/25 px-4 py-3 text-sm outline-none ring-1 ring-white/10 placeholder:text-[#B9B0A6] focus:ring-white/20"
                />
              </div>

              <div>
                <p className="text-xs text-[#B9B0A6]">Message</p>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Write an update for clients…"
                  rows={5}
                  className="mt-2 w-full rounded-2xl bg-black/25 px-4 py-3 text-sm outline-none ring-1 ring-white/10 placeholder:text-[#B9B0A6] focus:ring-white/20"
                />
              </div>

              <button
                onClick={() => {
                  const t = title.trim();
                  const b = body.trim();
                  if (!t || !b) return;
                  setPosts([
                    { id: Date.now(), title: t, body: b, createdAt: "Just now" },
                    ...posts,
                  ]);
                  setTitle("");
                  setBody("");
                }}
                className="w-full rounded-2xl bg-[#EEE6DB] py-3 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition"
              >
                Publish
              </button>

              <p className="text-xs text-[#B9B0A6]">
                Backend will later store posts and earnings per provider.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
