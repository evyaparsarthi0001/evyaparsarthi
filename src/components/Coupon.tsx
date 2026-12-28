"use client";

import { useState } from "react";

/* The discount code box, shared by the plans and the registration services.
   `cut` gives the price after the applied code. */
export function useCoupon(appliesTo = "prices") {
  const [entry, setEntry] = useState("");
  const [applied, setApplied] = useState<{ code: string; percent: number }>();
  const [problem, setProblem] = useState("");
  const [checking, setChecking] = useState(false);
  const cut = (n: number) => (applied ? Math.floor((n * (100 - applied.percent)) / 100) : n);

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

  const box = (
    <form onSubmit={apply} className="mx-auto mb-10 max-w-md rounded-2xl border border-blue-100 bg-white p-4 shadow-md">
      <label htmlFor="coupon" className="text-sm font-extrabold text-navy">Have a discount code?</label>
      {applied ? (
        <p className="mt-2 flex items-center justify-between gap-3 text-sm font-bold text-success" role="status">
          <span>{applied.code}: {applied.percent}% off applied to the {appliesTo} below</span>
          <button type="button" onClick={() => { setApplied(undefined); setEntry(""); }} className="cursor-pointer text-navy underline">Remove</button>
        </p>
      ) : (
        <div className="mt-2 flex gap-2">
          <input id="coupon" value={entry} onChange={(e) => setEntry(e.target.value)} placeholder="Enter code" autoComplete="off" className="min-w-0 flex-1 rounded-xl border border-blue-200 px-3 py-2 uppercase" />
          <button type="submit" disabled={checking || !entry.trim()} className="btn btn-accent disabled:opacity-50">{checking ? "Checking" : "Apply"}</button>
        </div>
      )}
      {problem && !applied && <p className="mt-2 text-sm font-bold text-red-700" role="alert">{problem}</p>}
    </form>
  );

  return { applied, cut, box };
}
