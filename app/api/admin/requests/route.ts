import { NextResponse } from "next/server";
import { getAdminDb } from "@/app/lib/firebaseAdmin";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getAdminDb();

    const snap = await db
      .collection("booking_requests")
      .orderBy("createdAt", "desc")
      .limit(200)
      .get();

    const items = snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as any),
    }));

    // ✅ return both so your current UI definitely works
    return NextResponse.json({ ok: true, items, requests: items });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || "Unknown error" },
      { status: 500 }
    );
  }
}

