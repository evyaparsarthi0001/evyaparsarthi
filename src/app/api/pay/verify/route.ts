import { createHmac, timingSafeEqual } from "node:crypto";

/* Confirms that a success message really came from Razorpay. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return Response.json({ ok: false }, { status: 503 });
  const expected = createHmac("sha256", secret).update(`${body?.razorpay_order_id}|${body?.razorpay_payment_id}`).digest("hex");
  const given = String(body?.razorpay_signature ?? "");
  const ok = given.length === expected.length && timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  return Response.json({ ok }, { status: ok ? 200 : 400 });
}
