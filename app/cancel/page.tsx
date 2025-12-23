import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="py-14">
      <div className="mx-auto max-w-4xl px-6">
        <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">PAYMENT</p>
          <h1 className="mt-3 font-serif text-4xl">Payment cancelled</h1>
          <p className="mt-3 text-sm text-[#B9B0A6]">
            No payment was taken. You can try again or submit a request instead.
          </p>

          <div className="mt-8 flex gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-2xl bg-[#EEE6DB] px-6 py-4 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition no-underline"
            >
              Back home
            </Link>
            <Link
              href="/stays"
              className="inline-flex items-center justify-center rounded-2xl border border-white/15 px-6 py-4 text-sm text-[#B9B0A6] hover:bg-white/5 transition no-underline"
            >
              Browse stays
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
