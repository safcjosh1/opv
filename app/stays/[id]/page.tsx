import Link from "next/link";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import RequestBookingButton from "../../components/RequestBookingButton";
import PayDepositButton from "@/app/components/PayDepositButton";


export const dynamic = "force-dynamic";

export default async function StayDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const ref = doc(db, "stays", id);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    return (
      <main className="py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
            <p className="font-serif text-3xl">Stay not found</p>
            <p className="mt-3 text-sm text-[#B9B0A6]">
              The listing you opened doesn’t exist.
            </p>
            <Link
              href="/stays"
              className="mt-6 inline-flex items-center justify-center rounded-2xl bg-[#EEE6DB] px-6 py-4 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition no-underline"
            >
              Back to Stays
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const stay = { id: snap.id, ...(snap.data() as any) };
  const liveViewers = Math.floor(Math.random() * 12 + 3);

  return (
    <main className="py-14">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">OPV STAYS</p>
          <h1 className="mt-3 font-serif text-5xl">{stay.title}</h1>
          <p className="mt-3 text-[#B9B0A6]">{stay.location}</p>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Image / Gallery placeholder */}
            <div className="lg:col-span-2 rounded-3xl bg-black/40 ring-1 ring-white/10 h-72 flex items-center justify-center">
              <span className="text-[#B9B0A6] text-sm">
                Image placeholder: {stay.image}
              </span>
            </div>

            {/* Right card */}
            <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 p-6">
              <p className="font-serif text-2xl">
                From £{Number(stay.price).toLocaleString("en-GB")} / night
              </p>
              <p className="mt-3 text-sm text-[#B9B0A6]">{stay.description}</p>

              <div className="mt-6 space-y-3 text-sm text-[#B9B0A6]">
                <div className="flex justify-between">
                  <span>Live viewers</span>
                  <span className="text-[#C7A548]">{liveViewers}</span>
                </div>
                <div className="flex justify-between">
                  <span>Lat</span>
                  <span>{Number(stay.lat).toFixed(4)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Lng</span>
                  <span>{Number(stay.lng).toFixed(4)}</span>
                </div>
              </div>

              {/* NEW: opens modal + submits Firestore request via API */}
              <RequestBookingButton type="stay" itemId={stay.id} itemTitle={stay.title} />
              <PayDepositButton type="stay" itemId={stay.id} itemTitle={stay.title} depositAmount={stay.price} />
              <Link
                href="/stays"
                className="mt-3 inline-flex w-full items-center justify-center rounded-2xl border border-white/15 px-6 py-4 text-sm text-[#B9B0A6] hover:bg-white/5 transition no-underline"
              >
                Back to stays
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
