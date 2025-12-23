import Link from "next/link";
import RequestBookingButton from "../../components/RequestBookingButton";
import { DRIVE as DRIVE_RAW } from "../../lib/drive";

export const dynamic = "force-dynamic";

type DriveItem = { id: string; [k: string]: any };

async function getParams(p: any): Promise<{ id?: string }> {
  // handles both params: {id} and params: Promise<{id}>
  if (p && typeof p.then === "function") return await p;
  return p ?? {};
}

export default async function DriveDetailPage({
  params,
}: {
  params: { id: string } | Promise<{ id: string }>;
}) {
  const resolved = await getParams(params);
  const rawId = resolved?.id;
  const id = rawId ? decodeURIComponent(String(rawId)).trim() : undefined;

  const DRIVE = DRIVE_RAW as unknown as DriveItem[];
  const validIds = DRIVE.map((d) => d?.id).filter(Boolean) as string[];

  const car = id ? DRIVE.find((c) => String(c.id).trim() === id) : undefined;

  if (!car) {
    return (
      <main className="py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
            <p className="font-serif text-3xl">Vehicle not found</p>
            <p className="mt-3 text-sm text-[#B9B0A6]">
              Debug:
              <br />
              URL id: <span className="text-[#EEE6DB]">{String(rawId)}</span>
              <br />
              Normalised: <span className="text-[#EEE6DB]">{String(id)}</span>
              <br />
              Valid IDs:
              <br />
              <span className="text-[#EEE6DB]">{validIds.join(", ")}</span>
            </p>

            <Link
              href="/drive"
              className="mt-6 inline-flex items-center justify-center rounded-2xl bg-[#EEE6DB] px-6 py-4 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition no-underline"
            >
              Back to Drive
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const title = car.title ?? car.name ?? car.model ?? "Luxury Vehicle";
  const description =
    car.description ?? car.details ?? "Premium chauffeur & self-drive options.";
  const price =
    typeof car.price === "number"
      ? car.price
      : Number.isFinite(Number(car.price))
      ? Number(car.price)
      : null;

  return (
    <main className="py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">OPV DRIVE</p>
          <h1 className="mt-3 font-serif text-5xl">{title}</h1>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 rounded-3xl bg-black/40 ring-1 ring-white/10 h-72 flex items-center justify-center">
              <span className="text-[#B9B0A6] text-sm">
                Image placeholder: {car.image ?? "(none)"}
              </span>
            </div>

            <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 p-6">
              <p className="font-serif text-2xl">
                {price ? `From £${price.toLocaleString("en-GB")} / day` : "Pricing on request"}
              </p>
              <p className="mt-3 text-sm text-[#B9B0A6]">{description}</p>

              <div className="mt-6 space-y-3 text-sm text-[#B9B0A6]">
                <div className="flex justify-between">
                  <span>Videographer</span>
                  <span className="text-[#C7A548]">Available</span>
                </div>
              </div>

              <RequestBookingButton type="drive" itemId={car.id} itemTitle={title} />

              <Link
                href="/drive"
                className="mt-3 inline-flex w-full items-center justify-center rounded-2xl border border-white/15 px-6 py-4 text-sm text-[#B9B0A6] hover:bg-white/5 transition no-underline"
              >
                Back to Drive
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
