import Stripe from "stripe";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { getAdminDb } from "@/app/lib/firebaseAdmin";

export const dynamic = "force-dynamic";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2024-06-20",
});

export async function POST(req: Request) {
  const sig = (await headers()).get("stripe-signature");
  if (!sig) return NextResponse.json({ ok: false, error: "Missing signature" }, { status: 400 });

  const body = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET as string
    );
  } catch (err: any) {
    return NextResponse.json({ ok: false, error: err.message }, { status: 400 });
  }

  // Only handle the important event
  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    const requestId = session.metadata?.requestId;
    if (requestId) {
      const db = getAdminDb();

      await db.collection("booking_requests").doc(requestId).set(
        {
          status: "paid",
          stripe: {
            sessionId: session.id,
            paymentIntent: session.payment_intent ?? null,
            amountTotal: session.amount_total ?? null,
            currency: session.currency ?? null,
          },
          paidAt: new Date(),
        },
        { merge: true }
      );
    }
  }

  return NextResponse.json({ ok: true });
}
