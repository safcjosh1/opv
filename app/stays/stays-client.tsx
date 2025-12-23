"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Stay } from "../lib/stays";

function formatPrice(n: number) {
  return `£${n.toLocaleString("en-GB")} / night`;
}

export default function StaysClient({ stays }: { stays: Stay[] }) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const active = useMemo(
    () => stays.find((s) => s.id === activeId) ?? null,
    [activeId, stays]
  );

  return (
    <main className="h-[calc(100vh-120px)]">
      <div className="grid h-full grid-cols-1 lg:grid-cols-2">
        {/* LEFT — LIST */}
        <div className="overflow-y-auto p-10 space-y-6">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="text-xs tracking-[0.28em] text-opv-sand">OPV STAYS</p>
              <h1 className="mt-3 font-serif text-4xl">Premium apartments & villas</h1>
              <p className="mt-3 text-sm text-opv-sand">
                Nights, weeks, or rolling months — curated and managed.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {stays.map((stay) => (
              <Link
                key={stay.id}
                href={`/stays/${stay.id}`}
                onMouseEnter={() => setActiveId(stay.id)}
                onMouseLeave={() => setActiveId(null)}
                className="block rounded-3xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 transition no-underline"
              >
                <div className="flex justify-between items-start gap-6">
                  <div className="min-w-0">
                    <p className="font-serif text-xl truncate">{stay.title}</p>
                    <p className="mt-1 text-sm text-opv-sand">{stay.location}</p>
                    <p className="mt-3 text-sm text-opv-sand line-clamp-2">
                      {stay.description}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-sm">{formatPrice(stay.price)}</p>
                    <p className="mt-2 text-xs text-opv-gold">
                      {Math.floor(Math.random() * 12 + 3)} viewing now
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* RIGHT — MAP MOCK */}
        <div className="hidden lg:flex items-center justify-center border-l border-white/10 bg-black/40">
          <div className="w-full max-w-md px-10 text-center">
            <p className="font-serif text-2xl">Map View</p>
            <p className="mt-2 text-sm text-opv-sand">
              {active
                ? `${active.title} • ${active.location}`
                : "Hover a stay to preview location"}
            </p>

            <div className="mt-8 rounded-[28px] bg-white/5 ring-1 ring-white/10 p-8">
              <div className="flex items-center justify-between text-xs text-opv-sand">
                <span>Latitude</span>
                <span>{active ? active.lat.toFixed(4) : "—"}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-opv-sand">
                <span>Longitude</span>
                <span>{active ? active.lng.toFixed(4) : "—"}</span>
              </div>

              <div className="mt-6 h-48 rounded-2xl bg-black/40 ring-1 ring-white/10 flex items-center justify-center">
                <span className="text-opv-sand text-sm">Map Placeholder</span>
              </div>

              <p className="mt-4 text-xs text-opv-sand">
                Next: Mapbox/Google Maps + clustered pins.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
