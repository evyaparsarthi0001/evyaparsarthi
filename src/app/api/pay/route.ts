import { payItem } from "@/lib/payments";

/* Creates a Razorpay order for one item. The keys are set in Vercel, never in this code. */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const item = typeof body?.item === "string" ? payItem(body.item) : undefined;
  if (!item) return Response.json({ error: "Unknown item" }, { status: 400 });

  const key = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key || !secret) return Response.json({ setup: false, ...item });

  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString("base64")}` },
    body: JSON.stringify({ amount: item.amount * 100, currency: "INR", notes: { item: item.label } }),
  });
  if (!res.ok) return Response.json({ error: "Could not start the payment" }, { status: 502 });
  const order = await res.json();
  return Response.json({ setup: true, key, orderId: order.id, ...item });
}
