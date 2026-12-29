"use client";

import { useState } from "react";
import { BadgeCheck, Building2, Check, FileText, Images, Store, TrendingUp, Wallet, X } from "lucide-react";
import { MarketLogo } from "./MarketLogo";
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

/* One colour for each kind of service, as on the Registrations page. */
const tones = {
  "Growth package": { icon: TrendingUp, tile: "from-blue-500 to-blue-700", panel: "border-blue-200 from-blue-100/80", on: "from-blue-600 to-indigo-700", ink: "text-blue-700" },
  "Brand store": { icon: Store, tile: "from-violet-500 to-fuchsia-700", panel: "border-violet-200 from-violet-100/80", on: "from-violet-600 to-fuchsia-700", ink: "text-violet-700" },
  "Listing package": { icon: Images, tile: "from-orange-500 to-rose-600", panel: "border-orange-200 from-orange-100/80", on: "from-orange-700 to-rose-700", ink: "text-orange-700" },
  "GST and tax": { icon: FileText, tile: "from-sky-500 to-blue-700", panel: "border-sky-200 from-sky-100/80", on: "from-sky-700 to-blue-700", ink: "text-sky-700" },
  "Registration": { icon: Building2, tile: "from-emerald-500 to-emerald-800", panel: "border-emerald-200 from-emerald-100/80", on: "from-emerald-700 to-teal-800", ink: "text-emerald-700" },
  "Licences and IP": { icon: BadgeCheck, tile: "from-violet-400 to-violet-700", panel: "border-violet-200 from-violet-100/80", on: "from-violet-600 to-purple-800", ink: "text-violet-700" },
  "Loan reports": { icon: TrendingUp, tile: "from-amber-500 to-orange-700", panel: "border-amber-200 from-amber-100/80", on: "from-amber-700 to-orange-800", ink: "text-amber-700" },
};
type Tone = keyof typeof tones;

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

  const group = (title: Tone, items: Item[]) => {
    const t = tones[title];
    return (
      <div key={title} className={`rounded-[28px] border bg-gradient-to-br via-white to-white p-4 shadow-[0_18px_40px_-28px_rgba(10,38,71,0.5)] sm:p-5 ${t.panel}`}>
        <div className="flex items-center gap-4">
          <span aria-hidden className={`grid h-12 w-12 place-items-center icon-tile bg-gradient-to-br text-white ${t.tile}`}><t.icon className="h-6 w-6" /></span>
          <p className={`text-sm font-extrabold tracking-wider uppercase ${t.ink}`}>{title}</p>
        </div>
        <div className={`mt-4 grid gap-3 ${items.length === 1 ? "" : "sm:grid-cols-2"} ${items.length === 3 ? "xl:grid-cols-3" : ""}`}>
          {items.map((item) => {
            const on = picked.includes(item.id);
            return (
              <button key={item.id} type="button" aria-pressed={on} onClick={() => toggle(item)} className={`flex cursor-pointer flex-col justify-between gap-3 rounded-2xl p-4 text-left transition duration-200 hover:-translate-y-1 ${on ? `bg-gradient-to-br text-white shadow-xl ${t.on}` : "border border-white bg-white text-navy shadow-[0_6px_0_rgba(10,38,71,0.08),0_14px_28px_-16px_rgba(10,38,71,0.45)]"}`}>
                <span className="text-sm font-bold">{item.label}</span>
                <span className="flex items-end justify-between gap-2">
                  <span className="text-2xl font-extrabold">{rupees(item.price)}{item.extra && <span className={`block text-xs font-semibold ${on ? "text-white" : "text-muted"}`}>{item.extra}</span>}</span>
                  <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${on ? "bg-white text-navy" : "bg-accent text-navy"}`}>{on ? <span className="flex items-center gap-1"><Check className="h-3.5 w-3.5" strokeWidth={3} />Added</span> : "+ Add"}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_380px]">
      <div className="space-y-10">
        <div className="space-y-4">
          <h3 className="text-2xl font-extrabold text-navy">Account management</h3>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" role="tablist" aria-label="Marketplace">
            {markets.map((m) => (
              <button key={m} type="button" role="tab" aria-selected={market === m} onClick={() => setMarket(m)} className={`flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 bg-white px-3 py-3 transition hover:-translate-y-0.5 ${market === m ? "border-navy shadow-xl" : "border-transparent opacity-75 shadow-md hover:opacity-100"}`}>
                <MarketLogo name={m} size="sm" decorative />
                <span className="text-xs font-extrabold text-navy">{m}</span>
              </button>
            ))}
          </div>
          {accountItems(market).map((s) => group(s.title as Tone, s.items))}
        </div>

        <div className="space-y-4">
          <h3 className="text-2xl font-extrabold text-navy">GST and registration services</h3>
          {categories.map((c) => group(c as Tone, services.filter((s) => s.category === c)))}
        </div>
      </div>

      <aside id="summary" className="scroll-mt-28 rounded-3xl bg-gradient-to-br from-navy via-brand to-violet-700 p-6 text-white shadow-[0_34px_70px_-28px_rgba(26,86,219,0.8)] ring-2 ring-accent lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
        <h3 className="flex items-center gap-3 text-lg font-extrabold"><span aria-hidden className="grid h-10 w-10 place-items-center icon-tile bg-accent text-navy"><Wallet className="h-5 w-5" /></span>Your payment{cart.length > 0 && <span className="ml-auto rounded-full bg-accent px-3 py-1 text-xs text-navy">{cart.length} added</span>}</h3>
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
