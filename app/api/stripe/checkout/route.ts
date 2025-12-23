import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getAdminDb } from "@/app/lib/firebaseAdmin";

export const dynamic = "force-dynamic";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2024-06-20",
});

export async function POST(req: Request) {
  try {
    const { requestId } = await req.json();

    if (!requestId || typeof requestId !== "string") {
      return NextResponse.json(
        { ok: false, error: "Missing requestId" },
        { status: 400 }
      );
    }

    const db = getAdminDb();
    const ref = db.collection("booking_requests").doc(requestId);
    const snap = await ref.get();

    if (!snap.exists) {
      return NextResponse.json(
        { ok: false, error: "Booking request not found" },
        { status: 404 }
      );
    }

    const data = snap.data() as any;

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Basic deposit logic (adjust later)
    const amount = 10000; // £100.00 in pence

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "gbp",
            product_data: {
              name: `OPV Deposit — ${data.itemTitle || "Booking request"}`,
              description: `${data.type || "request"} • ${data.itemId || ""}`.trim(),
            },
            unit_amount: amount,
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/request-confirmed`,
      cancel_url: `${origin}/stays/${request.itemId}`,


      metadata: {
        requestId,
        type: String(data.type || ""),
        itemId: String(data.itemId || ""),
        itemTitle: String(data.itemTitle || ""),
      },
    });

    return NextResponse.json({ ok: true, url: session.url });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || "Unknown error" },
      { status: 500 }
    );
  }
}
