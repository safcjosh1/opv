"use client";

import { useEffect, useMemo, useState } from "react";
import RequestActions from "./RequestActions";

type BookingRequest = {
  id: string;
  type: string;
  itemTitle: string;
  name: string;
  email: string;
  message: string;
  status: string;
  createdAt?: any;
};

export default function AdminRequestsPage() {
  const [requests, setRequests] = useState<BookingRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [mounted, setMounted] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/requests", { cache: "no-store" });
    const json = await res.json();
    setRequests(json.requests || []);
    setLoading(false);
  }

  useEffect(() => {
    setMounted(true);
    load();
  }, []);

  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return requests.filter((r) => {
      return (
        (r.name || "").toLowerCase().includes(s) ||
        (r.email || "").toLowerCase().includes(s) ||
        (r.itemTitle || "").toLowerCase().includes(s) ||
        (r.id || "").toLowerCase().includes(s)
      );
    });
  }, [requests, q]);

  return (
    <main className="py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-[28px] bg-white/5 ring-1 ring-white/10 p-8">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">ADMIN</p>
          <h1 className="mt-3 font-serif text-4xl">Booking requests</h1>
          <p className="mt-2 text-sm text-[#B9B0A6]">
            Review and manage concierge booking enquiries.
          </p>

          {/* Render input only after mount to avoid extension-injected attributes breaking hydration */}
          {mounted ? (
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, email, item, id..."
              autoComplete="off"
              className="mt-6 w-full rounded-2xl bg-black/30 px-4 py-3 text-sm text-[#EEE6DB] ring-1 ring-white/10 outline-none"
            />
          ) : (
            <div className="mt-6 h-[46px] w-full rounded-2xl bg-black/20 ring-1 ring-white/10" />
          )}

          {loading ? (
            <div className="mt-6 text-[#B9B0A6]">Loading…</div>
          ) : filtered.length === 0 ? (
            <div className="mt-6 text-[#B9B0A6]">No requests found.</div>
          ) : (
            <div className="mt-6 space-y-4">
              {filtered.map((r) => (
                <div
                  key={r.id}
                  className="rounded-2xl bg-black/30 ring-1 ring-white/10 p-5"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <p className="font-serif text-xl">{r.itemTitle}</p>
                      <p className="text-sm text-[#B9B0A6]">
                        {r.name || "—"} — {r.email || "—"}
                      </p>
                      <p className="mt-2 text-sm text-[#B9B0A6]">
                        {r.message || "No message"}
                      </p>
                      <p className="mt-2 text-xs text-[#7F776D]">
                        Type: {r.type} • Status:{" "}
                        <span className="text-[#C7A548]">{r.status}</span>
                      </p>
                    </div>

                    <RequestActions id={r.id} status={r.status} onUpdated={load} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
