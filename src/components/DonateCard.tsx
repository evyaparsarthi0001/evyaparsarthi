import { Heart } from "lucide-react";

/* Optional ₹10 donation, shown only on the Seller Tools page. */
export function DonateCard() {
  return (
    <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-amber-200 bg-amber-50 p-6 text-center shadow-lg">
      <p className="text-lg font-extrabold text-navy">Did these free tools help you?</p>
      <p className="mt-1 text-sm text-slate-600">The tools stay free. A donation is optional.</p>
      <a
        href="https://rzp.io/rzp/Ul71iwMv"
        target="_blank"
        rel="noopener"
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-extrabold text-slate-900 shadow-lg transition hover:-translate-y-0.5"
      >
        <Heart className="h-4 w-4" /> Donate ₹10
      </a>
    </div>
  );
}
