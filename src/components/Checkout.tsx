"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { pricing, registrationServices, waLink } from "@/lib/site";
import { growthId, listingId, rupees, serviceId, storeId } from "@/lib/payments";
import { PayButton } from "./PayButton";
import { WhatsAppIcon } from "./ui";

const markets = ["Amazon", "Flipkart", "Myntra", "Meesho"] as const;
type Market = (typeof markets)[number];

/* Choosing one item of a group removes the other: one plan length and one listing package per marketplace. */
type Item = { id: string; label: string; price: number; extra?: string; group?: string };

function accountItems(market: Market) {
  const meesho = market === "Meesho";
  const plans: Item[] = (meesho ? pricing.meesho.options : pricing.package.options).map((o) => ({
    id: growthId(market, o.months),
    label: `${market} growth package, ${o.months} ${o.months === 1 ? "month" : "months"}`,
    price: o.total,
    group: `${market}-plan`,
  }));
  const store: Item = {
    id: storeId(market),
    label: `${market} brand store and ${market === "Flipkart" ? "rich product description" : "A+ content"}`,
    price: meesho ? pricing.meesho.brandStorePrice : pricing.brandStore.price,
  };
  const listings: Item[] = pricing.listing.tiers.map((t) => ({ id: listingId(market, t.id), label: `${market} ${t.name}`, price: t.total, group: `${market}-listing` }));
  return [
    { title: "Growth package", items: plans },
    { title: "Brand store", items: [store] },
    { title: "Listing package", items: listings },
  ];
}

/* "₹9,500 + govt. fees" is paid as ₹9,500; the rest is shown as a note. */
const services: (Item & { category: string })[] = registrationServices.map((s) => {
  const [, amount, extra] = s.price.match(/^(\S+)\s*(.*)$/) ?? ["", s.price, ""];
  return { id: serviceId(s.name), label: s.name, price: Number(amount.replace(/[^0-9]/g, "")), extra, category: s.category };
});
const categories = [...new Set(services.map((s) => s.category))];
const everything: Item[] = [...markets.flatMap((m) => accountItems(m).flatMap((s) => s.items)), ...services];

export function Checkout() {
  const [market, setMarket] = useState<Market>("Amazon");
  const [picked, setPicked] = useState<string[]>([]);
  const [entry, setEntry] = useState("");
  const [applied, setApplied] = useState<{ code: string; percent: number }>();
  const [problem, setProblem] = useState("");
  const [checking, setChecking] = useState(false);

  const cart = picked.map((id) => everything.find((i) => i.id === id)!);
  const subtotal = cart.reduce((sum, i) => sum + i.price, 0);
  const total = applied ? Math.floor((subtotal * (100 - applied.percent)) / 100) : subtotal;

  function toggle(item: Item) {
    setPicked((now) =>
      now.includes(item.id)
        ? now.filter((id) => id !== item.id)
        : [...now.filter((id) => !item.group || everything.find((i) => i.id === id)?.group !== item.group), item.id],
    );
  }

  async function apply(e: React.FormEvent) {
    e.preventDefault();
    setChecking(true);
    setProblem("");
    try {
      const code = entry.trim().toUpperCase();
      const res = await fetch("/api/coupon", { method: "POST", body: JSON.stringify({ code }) });
      const data = await res.json();
      if (res.ok) setApplied({ code, percent: data.percent });
      else setProblem(data.error);
    } catch {
      setProblem("Could not check the code. Please try again.");
    }
    setChecking(false);
  }

  const message = `Hi, I want to pay ${rupees(total)} for:\n${cart.map((i) => `- ${i.label}: ${rupees(i.price)}${i.extra ? ` ${i.extra}` : ""}`).join("\n")}${applied ? `\nDiscount code ${applied.code} (${applied.percent}% off ${rupees(subtotal)})` : ""}`;

  const option = (item: Item) => {
    const on = picked.includes(item.id);
    return (
      <button key={item.id} type="button" aria-pressed={on} onClick={() => toggle(item)} className={`flex cursor-pointer items-center gap-3 rounded-2xl border-2 bg-white p-3.5 text-left shadow-sm transition ${on ? "border-brand shadow-md" : "border-transparent hover:border-blue-200"}`}>
        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${on ? "border-brand bg-brand text-white" : "border-line"}`}>{on && <Check className="h-3.5 w-3.5" strokeWidth={3} />}</span>
        <span className="flex-1 text-sm font-bold text-navy">{item.label}</span>
        <span className="text-right text-sm font-extrabold whitespace-nowrap text-navy">{rupees(item.price)}{item.extra && <span className="block text-xs font-semibold text-muted">{item.extra}</span>}</span>
      </button>
    );
  };

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-10">
        <div>
          <h3 className="text-xl font-extrabold text-navy">Account management</h3>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4" role="tablist" aria-label="Marketplace">
            {markets.map((m) => (
              <button key={m} type="button" role="tab" aria-selected={market === m} onClick={() => setMarket(m)} className={`cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition ${market === m ? "bg-navy text-white shadow-lg" : "border border-line bg-white text-ink"}`}>{m}</button>
            ))}
          </div>
          {accountItems(market).map((s) => (
            <div key={s.title} className="mt-5">
              <p className="mb-2 text-xs font-extrabold tracking-wider text-brand uppercase">{s.title}</p>
              <div className="grid gap-2 sm:grid-cols-2">{s.items.map(option)}</div>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-xl font-extrabold text-navy">GST and registration services</h3>
          {categories.map((c) => (
            <div key={c} className="mt-5">
              <p className="mb-2 text-xs font-extrabold tracking-wider text-brand uppercase">{c}</p>
              <div className="grid gap-2 sm:grid-cols-2">{services.filter((s) => s.category === c).map(option)}</div>
            </div>
          ))}
        </div>
      </div>

      <aside id="summary" className="scroll-mt-28 rounded-3xl bg-gradient-to-br from-navy via-navy-2 to-brand p-6 text-white shadow-2xl lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
        <h3 className="text-lg font-extrabold">Your payment</h3>
        {cart.length === 0 ? (
          <p className="mt-3 text-sm text-blue-100">Choose a service to see the cost.</p>
        ) : (
          <ul className="mt-4 space-y-3">
            {cart.map((i) => (
              <li key={i.id} className="flex items-start gap-2 text-sm">
                <button type="button" onClick={() => toggle(i)} aria-label={`Remove ${i.label}`} className="mt-0.5 cursor-pointer text-blue-200 hover:text-white"><X className="h-4 w-4" /></button>
                <span className="flex-1">{i.label}{i.extra && <span className="block text-xs text-blue-200">{i.extra}, paid separately</span>}</span>
                <span className="font-bold">{rupees(i.price)}</span>
              </li>
            ))}
          </ul>
        )}

        <form onSubmit={apply} className="mt-5 border-t border-white/15 pt-5">
          <label htmlFor="coupon" className="text-sm font-bold">Discount code</label>
          {applied ? (
            <p className="mt-2 flex items-center justify-between gap-3 text-sm font-bold text-emerald-300" role="status">
              <span>{applied.code}: {applied.percent}% off</span>
              <button type="button" onClick={() => { setApplied(undefined); setEntry(""); }} className="cursor-pointer text-white underline">Remove</button>
            </p>
          ) : (
            <div className="mt-2 flex gap-2">
              <input id="coupon" value={entry} onChange={(e) => setEntry(e.target.value)} placeholder="Enter code" autoComplete="off" className="min-w-0 flex-1 rounded-xl bg-white px-3 py-2 text-ink uppercase" />
              <button type="submit" disabled={checking || !entry.trim()} className="btn btn-accent disabled:opacity-50">{checking ? "Checking" : "Apply"}</button>
            </div>
          )}
          {problem && !applied && <p className="mt-2 text-sm font-bold text-orange-300" role="alert">{problem}</p>}
        </form>

        <div className="mt-5 border-t border-white/15 pt-5" aria-live="polite">
          {applied && subtotal > 0 && (
            <p className="flex justify-between text-sm text-blue-200"><span>Before discount</span><s>{rupees(subtotal)}</s></p>
          )}
          <p className="flex items-baseline justify-between"><span className="font-bold">Total</span><span className="text-4xl font-extrabold">{rupees(total)}</span></p>
          {applied && subtotal > 0 && <p className="mt-1 text-right text-sm font-bold text-emerald-300">You save {rupees(subtotal - total)}</p>}
        </div>

        {/* A single item at full price has its own payment page. Anything else is confirmed on WhatsApp. */}
        {cart.length === 1 && !applied ? (
          <div className="mt-5 text-center"><PayButton key={cart[0].id} item={cart[0].id} amount={total} className="btn btn-accent w-full py-3.5" /></div>
        ) : cart.length > 0 ? (
          <>
            <a href={waLink(message)} target="_blank" rel="noopener" className="btn btn-wa mt-5 w-full py-3.5"><WhatsAppIcon /> Pay {rupees(total)} on WhatsApp</a>
            <p className="mt-2 text-center text-xs text-blue-200">We confirm your order and send you the payment details.</p>
          </>
        ) : null}
      </aside>

      {cart.length > 0 && (
        <div className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 lg:hidden">
          <a href="#summary" className="btn btn-accent whitespace-nowrap shadow-xl">Total {rupees(total)}, view</a>
        </div>
      )}
    </div>
  );
}
