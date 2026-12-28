/* TEMPORARY: ₹10 payment to test Razorpay. Remove this file and its line in layout.tsx after testing. */
export function TestPayBar() {
  return (
    <div className="container-x pt-4 text-center">
      <a
        href="https://rzp.io/rzp/Ul71iwMv"
        target="_blank"
        rel="noopener"
        className="inline-block rounded-full bg-amber-400 px-6 py-3 text-sm font-extrabold text-slate-900 shadow-lg transition hover:-translate-y-0.5"
      >
        Test payment: Pay ₹10
      </a>
    </div>
  );
}
