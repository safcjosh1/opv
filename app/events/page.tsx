import Link from "next/link";
import { EVENTS } from "../lib/events";

export const dynamic = "force-dynamic";

export default function EventsPage() {
  return (
    <main className="py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">OPV EVENTS</p>
          <h1 className="mt-3 font-serif text-5xl">High Class Events</h1>
          <p className="mt-3 text-sm text-[#B9B0A6] max-w-2xl">
            VIP tables, private entry, bottle shows and curated nightlife — coordinated through OPV.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {EVENTS.map((e) => (
              <Link
                key={e.id}
                href={`/events/${e.id}`}
                className="group rounded-3xl bg-black/30 ring-1 ring-white/10 p-6 hover:bg-black/40 transition no-underline"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-serif text-2xl text-[#ECE7DF] group-hover:text-white transition">
                      {e.title}
                    </p>
                    <p className="mt-2 text-sm text-[#B9B0A6]">{e.subtitle}</p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">FROM</p>
                    <p className="mt-1 font-serif text-xl text-[#C7A548]">
                      {typeof (e as any).price === "number"
                        ? `£${(e as any).price.toLocaleString("en-GB")}`
                        : "On request"}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between text-sm text-[#B9B0A6]">
                  <span>{e.city}</span>
                  <span className="text-[#C7A548]">View details →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
