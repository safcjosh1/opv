"use client";

import { useState } from "react";

type Props = {
  type: "stay" | "drive" | "event";
  itemId: string;
  itemTitle: string;
};

export default function RequestBookingButton({ type, itemId, itemTitle }: Props) {
  const [open, setOpen] = useState(false);
  const [loadingRequest, setLoadingRequest] = useState(false);
  const [loadingDeposit, setLoadingDeposit] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  async function createRequest(): Promise<string> {
    setLoadingRequest(true);
    try {
      const res = await fetch("/api/booking-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, itemId, itemTitle, name, email, message }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || `Request failed (${res.status})`);
      }

      if (!data?.requestId) throw new Error("API did not return requestId");
      return String(data.requestId);
    } finally {
      setLoadingRequest(false);
    }
  }

  async function payDeposit() {
    setLoadingDeposit(true);
    try {
      // 1) Create request and get requestId
      const requestId = await createRequest();

      // 2) Open Stripe checkout using requestId
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || `Stripe failed (${res.status})`);
      }

      if (!data?.url) throw new Error("Stripe did not return checkout url");
      window.location.href = data.url;
    } catch (e: any) {
      alert(e?.message || "Failed to start deposit checkout");
    } finally {
      setLoadingDeposit(false);
    }
  }

  async function submitRequestOnly() {
    try {
      await createRequest();
      setOpen(false);
      alert("Request sent.");
    } catch (e: any) {
      alert(e?.message || "Failed to send request");
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="mt-6 w-full rounded-2xl bg-[#EEE6DB] px-6 py-4 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition"
      >
        Request booking via concierge
      </button>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 px-4">
          <div className="w-full max-w-xl rounded-[28px] bg-[#0C0B09] ring-1 ring-white/10 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">REQUEST</p>
                <p className="mt-2 font-serif text-2xl">{itemTitle}</p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-2xl border border-white/15 px-4 py-2 text-sm text-[#B9B0A6] hover:bg-white/5 transition"
              >
                Close
              </button>
            </div>

            <div className="mt-6 space-y-3">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm text-white ring-1 ring-white/10 outline-none"
              />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm text-white ring-1 ring-white/10 outline-none"
              />
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Message"
                rows={4}
                className="w-full rounded-2xl bg-white/5 px-4 py-3 text-sm text-white ring-1 ring-white/10 outline-none"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3">
              <button
                onClick={submitRequestOnly}
                disabled={loadingRequest || loadingDeposit}
                className="w-full rounded-2xl border border-white/15 px-6 py-4 text-sm text-[#B9B0A6] hover:bg-white/5 transition disabled:opacity-60"
              >
                {loadingRequest ? "Sending..." : "Send request"}
              </button>

              <button
                onClick={payDeposit}
                disabled={loadingRequest || loadingDeposit}
                className="w-full rounded-2xl bg-[#EEE6DB] px-6 py-4 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition disabled:opacity-60"
              >
                {loadingDeposit ? "Redirecting..." : "Pay deposit"}
              </button>

              <p className="text-xs text-[#B9B0A6] opacity-80">
                Deposit creates a request and opens Stripe checkout.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
