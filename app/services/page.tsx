"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

type Provider = {
  name: string;
  category: string;
  rating: number;
  reviews: number;
  eta: string;
  badge?: "Vetted" | "Featured" | "Available";
};

const PROVIDERS: Provider[] = [
  { name: "Elite Cleaning Services", category: "Cleaning", rating: 4.9, reviews: 214, eta: "25 min", badge: "Featured" },
  { name: "Crystal Clean Professionals", category: "Cleaning", rating: 4.8, reviews: 168, eta: "30 min", badge: "Vetted" },
  { name: "Meticulous Maintenance", category: "Maintenance", rating: 4.7, reviews: 96, eta: "45 min", badge: "Vetted" },
  { name: "Prestige Housekeeping", category: "Cleaning", rating: 4.8, reviews: 132, eta: "40 min" },
  { name: "Spotless Solutions", category: "Cleaning", rating: 4.7, reviews: 88, eta: "55 min" },
  { name: "Royal Clean Services", category: "Cleaning", rating: 4.9, reviews: 141, eta: "35 min", badge: "Available" },
  { name: "Elite Security Group", category: "Security", rating: 4.9, reviews: 77, eta: "60 min", badge: "Vetted" },
  { name: "Premier Guard Services", category: "Security", rating: 4.8, reviews: 52, eta: "75 min" },
  { name: "SecureLux Protection", category: "Security", rating: 4.7, reviews: 49, eta: "90 min" },
  { name: "Executive Assistants Pro", category: "Concierge", rating: 4.9, reviews: 61, eta: "120 min", badge: "Featured" },
  { name: "Luxury Lifestyle Managers", category: "Concierge", rating: 4.9, reviews: 58, eta: "140 min", badge: "Vetted" },
  { name: "Concierge Elite", category: "Concierge", rating: 4.8, reviews: 44, eta: "150 min" },
  { name: "Chef Alexandre", category: "Dining", rating: 4.9, reviews: 37, eta: "180 min", badge: "Available" },
  { name: "Gourmet Experiences", category: "Dining", rating: 4.8, reviews: 33, eta: "200 min" },
  { name: "Private Dining Co", category: "Dining", rating: 4.7, reviews: 29, eta: "220 min" },
  { name: "Luxury Transport Solutions", category: "Transport", rating: 4.8, reviews: 91, eta: "35 min", badge: "Vetted" },
  { name: "Premium Chauffeurs", category: "Transport", rating: 4.9, reviews: 112, eta: "25 min", badge: "Available" },
  { name: "Elite Driving Services", category: "Transport", rating: 4.7, reviews: 64, eta: "45 min" },
];

const CATEGORIES = ["All Services", "Cleaning", "Maintenance", "Security", "Concierge", "Dining", "Transport"] as const;
type Category = (typeof CATEGORIES)[number];

type SortKey = "Highest rated" | "Fastest arrival" | "Most reviewed";

function badgeStyle(b?: Provider["badge"]) {
  if (!b) return "hidden";
  if (b === "Featured") return "inline-flex bg-[#EEE6DB] text-[#0C0B09]";
  if (b === "Available") return "inline-flex bg-[#E2D5C6]/20 text-[#E2D5C6] ring-1 ring-[#E2D5C6]/25";
  return "inline-flex bg-white/10 text-[#ECE7DF] ring-1 ring-white/15";
}

export default function ServicesPage() {
  const [category, setCategory] = useState<Category>("All Services");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("Highest rated");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    let rows = PROVIDERS.filter((p) => {
      const catOk = category === "All Services" ? true : p.category === category;
      const qOk = q
        ? p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
        : true;
      return catOk && qOk;
    });

    rows = rows.sort((a, b) => {
      if (sort === "Highest rated") return b.rating - a.rating;
      if (sort === "Most reviewed") return b.reviews - a.reviews;

      // Fastest arrival sort: parse minutes
      const am = parseInt(a.eta);
      const bm = parseInt(b.eta);
      return am - bm;
    });

    return rows;
  }, [category, query, sort]);

  return (
    <main className="py-14">
      <div className="mx-auto max-w-6xl px-6">
        {/* Top spacing similar to reference */}
        <div className="text-center">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">OPV SERVICES</p>
          <h1 className="mt-5 font-serif text-4xl md:text-5xl">Property Services</h1>
          <p className="mt-4 text-sm md:text-base text-[#D6CFC6]">
            Vetted partners for cleaning, maintenance, security and lifestyle management.
          </p>
        </div>

        {/* Controls */}
        <div className="mt-10 flex flex-col items-center gap-5">
          {/* Pills */}
          <div className="flex flex-wrap justify-center gap-3">
            {CATEGORIES.map((c) => {
              const active = c === category;
              return (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={
                    "rounded-full px-4 py-2 text-xs tracking-wide transition " +
                    (active
                      ? "bg-[#EEE6DB] text-[#0C0B09]"
                      : "bg-white/5 text-[#ECE7DF] ring-1 ring-white/10 hover:bg-white/10")
                  }
                >
                  {c}
                </button>
              );
            })}
          </div>

          {/* Search + sort row */}
          <div className="flex w-full max-w-3xl flex-col gap-3 md:flex-row md:items-center md:gap-4">
            <div className="flex-1 rounded-2xl bg-black/25 ring-1 ring-white/10 px-4 py-3">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search service providers…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-[#B9B0A6]"
              />
            </div>

            <div className="rounded-2xl bg-black/25 ring-1 ring-white/10 px-4 py-3">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="bg-transparent text-sm outline-none text-[#ECE7DF]"
              >
                <option className="bg-[#0C0B09]" value="Highest rated">
                  Highest rated
                </option>
                <option className="bg-[#0C0B09]" value="Fastest arrival">
                  Fastest arrival
                </option>
                <option className="bg-[#0C0B09]" value="Most reviewed">
                  Most reviewed
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid centered like your reference */}
        <div className="mt-10">
          <div className="mx-auto max-w-3xl">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {filtered.map((p) => (
                <div
                  key={p.name}
                  className="rounded-3xl bg-white/5 p-5 ring-1 ring-white/10 hover:bg-white/7 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-serif text-lg leading-tight">{p.name}</p>
                      <p className="mt-2 text-xs text-[#B9B0A6]">
                        {p.category}
                      </p>
                    </div>

                    <span
                      className={
                        "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium " +
                        badgeStyle(p.badge)
                      }
                    >
                      {p.badge}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <p className="text-xs text-[#D6CFC6]">
                      ⭐ {p.rating.toFixed(1)} <span className="text-[#B9B0A6]">({p.reviews})</span>
                    </p>
                    <p className="text-xs text-[#D6CFC6]">{p.eta}</p>
                  </div>

                  <button className="mt-5 w-full rounded-2xl bg-[#EEE6DB] py-2.5 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition">
                    Request
                  </button>
                </div>
              ))}
            </div>

            {/* Provider CTA */}
            <div className="mt-12 rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10 text-center">
              <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">PARTNERS</p>
              <h2 className="mt-4 font-serif text-3xl">Service provider portal</h2>
              <p className="mt-3 text-sm text-[#D6CFC6]">
                For cleaners, security teams, maintenance and concierge partners to manage
                their rating and posts.
              </p>
              <Link
                href="/provider/login"
                className="mt-7 inline-block rounded-2xl bg-[#EEE6DB] px-6 py-3 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition no-underline"
              >
                Provider login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
