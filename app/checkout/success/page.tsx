import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="py-16">
      <div className="mx-auto max-w-3xl px-6">
        <div className="rounded-[28px] bg-white/5 p-10 ring-1 ring-white/10">
          <p className="text-xs tracking-[0.28em] text-[#B9B0A6]">PAYMENT</p>
          <h1 className="mt-3 font-serif text-4xl">Payment received</h1>
          <p className="mt-3 text-[#B9B0A6]">
            Your request is confirmed. OPV will contact you shortly.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-2xl bg-[#EEE6DB] px-6 py-4 text-sm font-medium text-[#0C0B09] hover:bg-[#E2D5C6] transition no-underline"
          >
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
