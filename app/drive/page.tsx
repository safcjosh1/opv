import Link from "next/link";
import { DRIVE } from "../lib/drive";

export const dynamic = "force-dynamic";

export default function DrivePage() {
  return (
    <main className="py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">OPV DRIVE</p>
          <h1 className="mt-3 font-serif text-5xl">Chauffeur & Luxury Vehicles</h1>
          <p className="mt-3 text-sm text-[#B9B0A6]">
            Curated fleet for executive transport, self-drive experiences, and media packages.
          </p>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {DRIVE.map((car) => (
              <div
                key={car.id}
                className="rounded-3xl bg-white/5 ring-1 ring-white/10 p-6"
              >
                <div className="h-36 rounded-2xl bg-black/40 ring-1 ring-white/10 flex items-center justify-center">
                  <span className="text-xs text-[#B9B0A6]">
                    Image placeholder: {car.image ?? "(none)"}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="font-serif text-2xl">
                    {car.title ?? car.name ?? car.model ?? "Luxury Vehicle"}
                  </p>
                  <p className="mt-2 text-sm text-[#B9B0A6]">
                    {car.subtitle ??
                      car.description ??
                      "Chauffeur or self-drive available. Videographer add-on available."}
                  </p>

                  <div className="mt-4 flex items-center justify-between text-sm text-[#B9B0A6]">
                    <span>{car.category ?? "Drive"}</span>
                    <span className="text-[#C7A548]">
                      {typeof (car as any).price === "number"
                        ? `From £${(car as any).price.toLocaleString("en-GB")}/day`
                        : "Pricing on request"}
                    </span>
                  </div>

                  {/* IMPORTANT: this must be /drive/${car.id} */}
                  <Link
                    href={`/drive/${car.id}`}
                    className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-[#EEE6DB] px-6 py-4 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition no-underline"
                  >
                    View vehicle
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* quick debug: you can delete later */}
          <div className="mt-10 text-xs text-[#B9B0A6]">
            Valid IDs:{" "}
            <span className="text-[#EEE6DB]">
              {DRIVE.map((d) => d.id).join(", ")}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
