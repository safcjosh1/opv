import Link from "next/link";
import RequestBookingButton from "../../components/RequestBookingButton";
import { EVENTS } from "../../lib/events";

export const dynamic = "force-dynamic";

function norm(v: unknown) {
  return decodeURIComponent(String(v ?? "")).trim().toLowerCase();
}

export default async function EventDetailPage({
  params,
}: {
  // keep it loose so it compiles even if Next/types are being annoying
  params: any;
}) {
  // ✅ handle Next params in ANY shape (object, promise, array)
  const resolvedParams =
    params && typeof params?.then === "function" ? await params : params;

  const rawId = resolvedParams?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  const idNorm = norm(id);

  const event = EVENTS.find((e: any) => norm(e.id) === idNorm);

  if (!event) {
    return (
      <main className="py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
            <p className="font-serif text-3xl">Event not found</p>
            <p className="mt-3 text-sm text-[#B9B0A6]">
              The event you opened doesn’t exist in the demo dataset.
            </p>

            {/* DEBUG (leave this in until it's fixed) */}
            <div className="mt-6 rounded-2xl bg-black/30 ring-1 ring-white/10 p-4 text-sm text-[#B9B0A6]">
              <p className="font-medium text-[#ECE7DF]">Debug</p>
              <p className="mt-2">raw params.id: {String(rawId)}</p>
              <p className="mt-1">normalised url id: {idNorm || "(empty)"}</p>
              <p className="mt-4 font-medium text-[#ECE7DF]">Valid IDs</p>
              <ul className="mt-2 list-disc pl-5 space-y-1">
                {EVENTS.map((e: any) => (
                  <li key={e.id}>
                    {e.id} <span className="opacity-60">({norm(e.id)})</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/events"
              className="mt-8 inline-flex items-center justify-center rounded-2xl bg-[#EEE6DB] px-6 py-4 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition no-underline"
            >
              Back to Events
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const liveViewers = Math.floor(Math.random() * 10 + 3);

  return (
    <main className="py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">OPV EVENTS</p>
          <h1 className="mt-3 font-serif text-5xl">{event.title}</h1>
          <p className="mt-3 text-[#B9B0A6]">{event.city}</p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-3xl bg-black/40 ring-1 ring-white/10 h-72 flex items-center justify-center">
              <span className="text-[#B9B0A6] text-sm">
                Image placeholder: {(event as any).image ?? "/events/placeholder.jpg"}
              </span>
            </div>

            <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 p-6">
              <p className="font-serif text-2xl">
                {typeof (event as any).price === "number"
                  ? `From £${(event as any).price.toLocaleString("en-GB")}`
                  : "Pricing on request"}
              </p>

              <p className="mt-3 text-sm text-[#B9B0A6]">{event.subtitle}</p>

              <div className="mt-6 space-y-3 text-sm text-[#B9B0A6]">
                <div className="flex justify-between">
                  <span>Live viewers</span>
                  <span className="text-[#C7A548]">{liveViewers}</span>
                </div>
                <div className="flex justify-between">
                  <span>Category</span>
                  <span>{(event as any).category ?? "Nightlife"}</span>
                </div>
              </div>

              <RequestBookingButton
                type="event"
                itemId={event.id}
                itemTitle={event.title}
              />

              <Link
                href="/events"
                className="mt-3 inline-flex w-full items-center justify-center rounded-2xl border border-white/15 px-6 py-4 text-sm text-[#B9B0A6] hover:bg-white/5 transition no-underline"
              >
                Back to Events
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}


