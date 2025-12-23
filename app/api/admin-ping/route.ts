import { NextResponse } from "next/server";
import { getAdminDb } from "@/app/lib/firebaseAdmin";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getAdminDb();
    const snap = await db.collection("booking_requests").limit(1).get();

    return NextResponse.json({
      ok: true,
      route: "/api/admin-ping",
      booking_requests_count: snap.size,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        ok: false,
        route: "/api/admin-ping",
        error: err?.message ?? String(err),
      },
      { status: 500 }
    );
  }
}

