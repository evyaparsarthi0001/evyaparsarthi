"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import { CreditCard } from "lucide-react";
import { waLink } from "@/lib/site";
import { rupees } from "@/lib/payments";

type Checkout = new (options: Record<string, unknown>) => { open: () => void };
type Note = { title: string; text: string; help?: string };

function loadCheckout() {
  return new Promise<Checkout>((resolve, reject) => {
    const w = window as unknown as { Razorpay?: Checkout };
    if (w.Razorpay) return resolve(w.Razorpay);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => (w.Razorpay ? resolve(w.Razorpay) : reject());
    s.onerror = () => { s.remove(); reject(); };
    document.body.appendChild(s);
  });
}

const post = (url: string, data: unknown) =>
  fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }).then((r) => {
    if (!r.ok) throw new Error();
    return r.json();
  });

/* Pays for exactly one item: opens Razorpay with that amount and nothing else to choose. */
export function PayButton({ item, amount, className }: { item: string; amount: number; className: string }) {
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<Note | null>(null);

  async function pay() {
    setBusy(true);
    try {
      const order = await post("/api/pay", { item });
      if (!order.setup) {
        setNote(process.env.NODE_ENV === "development"
          ? { title: `Demo: you would pay ${rupees(order.amount)}`, text: `${order.label}. Razorpay will open here with only this amount. No money is taken in this demo.` }
          : { title: "Online payment is coming soon", text: `Please message us to pay for ${order.label}.`, help: order.label });
        return;
      }
      const Razorpay = await loadCheckout();
      new Razorpay({
        key: order.key,
        order_id: order.orderId,
        name: "Evyapar Sarthi",
        description: order.label,
        theme: { color: "#1a56db" },
        handler: (response: unknown) => {
          post("/api/pay/verify", response)
            .then(() => setNote({ title: "Payment received. Thank you!", text: `${order.label}, ${rupees(order.amount)}. Message us so we can start.`, help: order.label }))
            .catch(() => setNote({ title: "Please check your payment", text: "We could not confirm it here. Don't pay again. Message us and we will check.", help: order.label }));
        },
      }).open();
    } catch {
      setNote({ title: "Payment could not start", text: "Please try again, or message us.", help: item });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" onClick={pay} disabled={busy} className={className}>
        <CreditCard className="h-4 w-4" /> {busy ? "Opening…" : `Pay ${rupees(amount)}`}
      </button>
      {note && createPortal(
        <div className="fixed inset-0 z-[100] grid place-items-center bg-navy/60 p-4" onClick={() => setNote(null)}>
          <div role="dialog" aria-modal="true" aria-label={note.title} className="w-full max-w-sm rounded-3xl bg-white p-6 text-center text-ink shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <p className="text-xl font-extrabold text-navy">{note.title}</p>
            <p className="mt-3 text-sm text-muted">{note.text}</p>
            {note.help && <a href={waLink(`Hi, this is about payment for ${note.help}.`)} target="_blank" rel="noopener" className="btn btn-accent mt-5 w-full">Message us</a>}
            <button type="button" onClick={() => setNote(null)} className="btn btn-outline mt-3 w-full">Close</button>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
