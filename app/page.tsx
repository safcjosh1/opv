import Link from "next/link";

export default function HomePage() {
  return (
    <div className="pt-6">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-[28px] bg-white/5">
        {/* soft vignette */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 left-1/2 h-72 w-[900px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-40 left-1/2 h-72 w-[900px] -translate-x-1/2 rounded-full bg-black/40 blur-3xl" />
        </div>

        <div className="relative p-12 md:p-16">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">
            OPV LUXURY
          </p>

          <h1 className="mt-6 font-serif text-5xl md:text-6xl leading-[1.05] tracking-wide">
            Luxury Living
            <span className="block text-[#E2D5C6]">Elevated.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-sm md:text-base leading-relaxed text-[#D6CFC6]">
            A unified luxury ecosystem for premium stays, private transport, and
            concierge lifestyle services — curated, discreet, and executed to
            the highest standard.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/stays"
              className="rounded-2xl bg-[#EEE6DB] px-6 py-3 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition no-underline"
            >
              Explore Stays
            </Link>
            <Link
              href="/services"
              className="rounded-2xl bg-white/10 px-6 py-3 text-sm text-[#ECE7DF] hover:bg-white/15 transition no-underline"
            >
              View Services
            </Link>
            <Link
              href="/concierge"
              className="rounded-2xl bg-white/10 px-6 py-3 text-sm text-[#ECE7DF] hover:bg-white/15 transition no-underline"
            >
              Concierge
            </Link>
          </div>

          {/* Trust row */}
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Curated inventory",
                text: "Vetted stays, chauffeurs and partners. No marketplace chaos.",
              },
              {
                title: "Discreet by design",
                text: "White-glove coordination for privacy-first clients.",
              },
              {
                title: "One ecosystem",
                text: "Stay + drive + services — coordinated through concierge.",
              },
            ].map((x) => (
              <div
                key={x.title}
                className="rounded-2xl bg-black/25 px-7 py-6 ring-1 ring-white/10"
              >
                <p className="font-serif text-xl">{x.title}</p>
                <p className="mt-2 text-sm text-[#B9B0A6]">{x.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THREE PANELS */}
      <section className="mt-12 grid gap-8 md:grid-cols-3">
        {[
          {
            tag: "STAYS",
            title: "Premium apartments & villas",
            text: "Nights, weeks, or rolling months — mapped, curated, and managed.",
            href: "/stays",
            cta: "Browse stays",
            primary: true,
          },
          {
            tag: "DRIVE",
            title: "Chauffeur & premium transport",
            text: "Book transport or request sourcing for specific vehicles.",
            href: "/services",
            cta: "View options",
          },
          {
            tag: "CONCIERGE",
            title: "Lifestyle management",
            text: "Personal assistants, house managers, events, procurement.",
            href: "/concierge",
            cta: "Request concierge",
          },
        ].map((x) => (
          <div
            key={x.tag}
            className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10"
          >
            <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">{x.tag}</p>
            <h2 className="mt-4 font-serif text-3xl">{x.title}</h2>
            <p className="mt-3 text-sm text-[#D6CFC6]">{x.text}</p>
            <Link
              href={x.href}
              className={
                "mt-7 inline-block rounded-2xl px-5 py-3 text-sm transition no-underline " +
                (x.primary
                  ? "bg-[#EEE6DB] text-[#0C0B09] hover:bg-[#E2D5C6]"
                  : "bg-white/10 text-[#ECE7DF] hover:bg-white/15")
              }
            >
              {x.cta}
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}
<div className="p-10 text-5xl text-red-500">TAILWIND TEST</div>
