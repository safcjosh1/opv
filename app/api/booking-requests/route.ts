import { NextResponse } from "next/server";
import { getAdminDb } from "@/app/lib/firebaseAdmin";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const type = String(body?.type || "");
    const itemId = String(body?.itemId || "");
    const itemTitle = String(body?.itemTitle || "");
    const name = String(body?.name || "");
    const email = String(body?.email || "");
    const message = String(body?.message || "");

    if (!type || !itemId || !itemTitle) {
      return NextResponse.json(
        { ok: false, error: "Missing type/itemId/itemTitle" },
        { status: 400 }
      );
    }

    const db = getAdminDb();

    const docRef = await db.collection("booking_requests").add({
      type,
      itemId,
      itemTitle,
      name,
      email,
      message,
      status: "new",
      createdAt: new Date(),
    });

    // ✅ THIS IS THE IMPORTANT PART
    return NextResponse.json({ ok: true, requestId: docRef.id });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || "Unknown error" },
      { status: 500 }
    );
  }
}
