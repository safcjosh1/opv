"use client";

import { useMemo, useState } from "react";

type Pill =
  | "All"
  | "Personal Assistants"
  | "House Managers"
  | "Event Planning"
  | "Luxury Procurement"
  | "Private Chef"
  | "Driver"
  | "Maintenance";

type Service = {
  title: string;
  subtitle: string;
  description: string;
  eta: string;
  priceHint: string;
  tag: Pill;
};

const SERVICES: Service[] = [
  {
    title: "Personal Assistants",
    subtitle: "Dedicated daily management",
    description:
      "Scheduling, bookings, logistics, and private arrangements handled end-to-end.",
    eta: "Within 2–6 hrs",
    priceHint: "Retainer / hourly",
    tag: "Personal Assistants",
  },
  {
    title: "House Managers",
    subtitle: "Property + staff coordination",
    description:
      "Staff scheduling, stocking, handovers, maintenance escalation and standards checks.",
    eta: "Same day",
    priceHint: "Retainer",
    tag: "House Managers",
  },
  {
    title: "Event Planning",
    subtitle: "Private dinners → full productions",
    description:
      "Venue sourcing, guest management, security, suppliers and discreet execution.",
    eta: "24–72 hrs",
    priceHint: "Project-based",
    tag: "Event Planning",
  },
  {
    title: "Luxury Procurement",
    subtitle: "Access + sourcing",
    description:
      "Hard-to-find items, last-minute requests, premium gifting and VIP reservations.",
    eta: "By request",
    priceHint: "Service fee",
    tag: "Luxury Procurement",
  },
  {
    title: "Private Chef",
    subtitle: "In-property dining",
    description:
      "Chef sourcing, menus, dietary preferences, and premium pantry stocking.",
    eta: "24–48 hrs",
    priceHint: "Package / per night",
    tag: "Private Chef",
  },
  {
    title: "Driver",
    subtitle: "Chauffeur coordination",
    description:
      "Professional chauffeurs, airport transfers, security-aware routing and discretion.",
    eta: "30–90 min",
    priceHint: "Hourly / day",
    tag: "Driver",
  },
  {
    title: "Maintenance",
    subtitle: "Priority response",
    description:
      "Trusted partners for rapid fixes, inspections, and high-standard finishing.",
    eta: "Same day",
    priceHint: "Quoted",
    tag: "Maintenance",
  },
];

const PILLS: Pill[] = [
  "All",
  "Personal Assistants",
  "House Managers",
  "Event Planning",
  "Luxury Procurement",
  "Private Chef",
  "Driver",
  "Maintenance",
];

export default function ConciergePage() {
  const [pill, setPill] = useState<Pill>("All");
  const [note, setNote] = useState("");

  const visible = useMemo(() => {
    if (pill === "All") return SERVICES;
    return SERVICES.filter((s) => s.tag === pill);
  }, [pill]);

  return (
    <main className="py-14">
      <div className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-[28px] bg-white/5 ring-1 ring-white/10">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 left-1/2 h-72 w-[900px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-40 left-1/2 h-72 w-[900px] -translate-x-1/2 rounded-full bg-black/40 blur-3xl" />
          </div>

          <div className="relative p-12 md:p-16 text-center">
            <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">
              OPV CONCIERGE
            </p>
            <h1 className="mt-6 font-serif text-5xl md:text-6xl tracking-wide text-[#E2D5C6]">
              Comprehensive Lifestyle Management
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-sm md:text-base leading-relaxed text-[#D6CFC6]">
              Discreet coordination across stays, transport and services — with
              a single point of contact.
            </p>
          </div>
        </section>

        {/* Category cards row (big blocks like your screenshot) */}
        <section className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { title: "Concierge", sub: "Personal assistants and house managers" },
            { title: "K-9 Units", sub: "Guard dogs certified walkers" },
            { title: "Security Services", sub: "Professional protection and peace of mind" },
          ].map((x) => (
            <div
              key={x.title}
              className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10"
            >
              <h2 className="font-serif text-3xl">{x.title}</h2>
              <p className="mt-3 text-sm text-[#B9B0A6]">{x.sub}</p>
            </div>
          ))}
        </section>

        {/* Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {PILLS.map((p) => {
            const active = p === pill;
            return (
              <button
                key={p}
                onClick={() => setPill(p)}
                className={
                  "rounded-full px-4 py-2 text-xs tracking-wide transition " +
                  (active
                    ? "bg-[#EEE6DB] text-[#0C0B09]"
                    : "bg-white/5 text-[#ECE7DF] ring-1 ring-white/10 hover:bg-white/10")
                }
              >
                {p}
              </button>
            );
          })}
        </div>

        {/* Services grid */}
        <section className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.map((s) => (
            <div
              key={s.title}
              className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10"
            >
              <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">
                {s.tag.toUpperCase()}
              </p>
              <h3 className="mt-4 font-serif text-3xl">{s.title}</h3>
              <p className="mt-2 text-sm text-[#B9B0A6]">{s.subtitle}</p>
              <p className="mt-5 text-sm leading-relaxed text-[#D6CFC6]">
                {s.description}
              </p>

              <div className="mt-7 flex items-center justify-between">
                <p className="text-xs text-[#B9B0A6]">ETA: {s.eta}</p>
                <p className="text-xs text-[#B9B0A6]">{s.priceHint}</p>
              </div>

              <button className="mt-7 w-full rounded-2xl bg-[#EEE6DB] py-3 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition">
                Request via Concierge
              </button>
            </div>
          ))}
        </section>

        {/* Request form (frontend only) */}
        <section className="mt-12 rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">
            REQUEST
          </p>
          <h2 className="mt-4 font-serif text-3xl">
            Tell us what you need
          </h2>
          <p className="mt-3 text-sm text-[#D6CFC6]">
            This is a UI placeholder. Later it will create a request ticket and
            start chat.
          </p>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. 3-night stay + chauffeur + private chef + photographer, late arrival, privacy required…"
            rows={5}
            className="mt-7 w-full rounded-2xl bg-black/25 px-4 py-3 text-sm outline-none ring-1 ring-white/10 placeholder:text-[#B9B0A6] focus:ring-white/20"
          />

          <button className="mt-6 rounded-2xl bg-[#EEE6DB] px-6 py-3 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition">
            Submit request
          </button>
        </section>
      </div>
    </main>
  );
}
