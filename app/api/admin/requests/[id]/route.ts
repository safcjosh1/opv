import { NextResponse } from "next/server";
import { getAdminDb } from "@/app/lib/firebaseAdmin";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const id = params?.id;
    if (!id) {
      return NextResponse.json(
        { ok: false, error: "Missing request id" },
        { status: 400 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const status = String(body?.status || "");

    if (!["new", "contacted", "closed"].includes(status)) {
      return NextResponse.json(
        { ok: false, error: "Invalid status" },
        { status: 400 }
      );
    }

    const db = getAdminDb();

    await db.collection("booking_requests").doc(id).set(
      {
        status,
        updatedAt: new Date(),
      },
      { merge: true }
    );

    return NextResponse.json({ ok: true, id, status });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || "Unknown error" },
      { status: 500 }
    );
  }
}
