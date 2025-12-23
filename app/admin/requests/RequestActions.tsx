"use client";

import { useState } from "react";

export default function RequestActions({
  id,
  status,
  onUpdated,
}: {
  id: string;
  status: string;
  onUpdated: () => void;
}) {
  const [busy, setBusy] = useState(false);

  async function setStatus(nextStatus: "new" | "contacted" | "closed") {
    if (!id) {
      alert("Missing request id");
      return;
    }

    setBusy(true);
    try {
      const res = await fetch(`/api/admin/requests/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok || !json?.ok) {
        alert(json?.error || "Failed to update status");
        return;
      }

      onUpdated();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2 min-w-[180px]">
      <button
        disabled={busy || status === "contacted"}
        onClick={() => setStatus("contacted")}
        className="rounded-2xl bg-[#EEE6DB] px-4 py-3 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition disabled:opacity-60"
      >
        Mark contacted
      </button>

      <button
        disabled={busy || status === "closed"}
        onClick={() => setStatus("closed")}
        className="rounded-2xl border border-white/15 px-4 py-3 text-sm text-[#B9B0A6] hover:bg-white/5 transition disabled:opacity-60"
      >
        Close request
      </button>
    </div>
  );
}
