"use client";

import { useState } from "react";

type Props = {
  type: "stay" | "drive" | "event";
  itemId: string;
  itemTitle: string;
  name?: string;
  email?: string;
  message?: string;
};

export default function PayDepositButton({
  type,
  itemId,
  itemTitle,
  name = "",
  email = "",
  message = "",
}: Props) {
  const [loading, setLoading] = useState(false);

  async function createRequest(): Promise<string> {
    const res = await fetch("/api/booking-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type,
        itemId,
        itemTitle,
        name,
        email,
        message,
      }),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok || !data?.ok) {
      throw new Error(data?.error || `booking-requests failed (${res.status})`);
    }

    if (!data?.requestId) throw new Error("booking-requests returned no requestId");
    return String(data.requestId);
  }

  async function startCheckout(requestId: string) {
    const res = await fetch("/api/stripe/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ requestId }),
    });

    const data = await res.json().catch(() => null);

    if (!res.ok || !data?.ok) {
      throw new Error(data?.error || `checkout failed (${res.status})`);
    }

    if (!data?.url) throw new Error("checkout returned no url");
    window.location.href = data.url;
  }

  async function onClick() {
    setLoading(true);
    try {
      const requestId = await createRequest();   // ✅ step 1
      await startCheckout(requestId);            // ✅ step 2
    } catch (e: any) {
      alert(e?.message || "Deposit failed");
      setLoading(false);
    }
  }

  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="mt-3 w-full rounded-2xl bg-[#EEE6DB] px-6 py-4 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition disabled:opacity-60"
    >
      {loading ? "Redirecting..." : "Pay deposit"}
    </button>
  );
}

