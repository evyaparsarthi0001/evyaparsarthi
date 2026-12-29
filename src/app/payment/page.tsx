import type { Metadata } from "next";
import { Checkout } from "@/components/Checkout";

export const metadata: Metadata = {
  title: "Pay Online",
  description: "Pay E Vyapar Sarthi online. Choose account management, brand store, listings, GST or registration services, apply a discount code and see your total.",
};

export default function PaymentPage() {
  return (
    <>
      <section className="px-3 pt-3 sm:px-6 sm:pt-6">
        <div className="relative mx-auto max-w-7xl overflow-clip rounded-[32px] bg-gradient-to-br from-navy via-brand to-violet-700 pt-12 pb-14 text-center text-white sm:rounded-[48px]">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-fuchsia-400/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-accent/35 blur-3xl" />
          <div className="pointer-events-none absolute -left-12 top-8 h-44 w-44 rounded-full border-[26px] border-white/10" />
          <div className="container-x relative">
            <span className="inline-block rounded-full bg-accent px-3 py-1.5 text-xs font-extrabold tracking-wider text-navy uppercase">Pay online</span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">Choose what you are <span className="text-accent">paying for</span></h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">Account management, brand store, listings, GST and registrations, all in one place.</p>
            <ol className="mt-7 flex flex-wrap justify-center gap-3">
              {["Choose your services", "Add your discount code", "Pay securely"].map((t, i) => (
                <li key={t} className="flex items-center gap-2 rounded-full bg-white/15 py-2 pr-4 pl-2 text-sm font-bold"><span className="grid h-7 w-7 place-items-center rounded-full bg-white text-navy">{i + 1}</span>{t}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-3 py-8 sm:px-6">
        <div className="mx-auto max-w-7xl overflow-clip rounded-[32px] border border-blue-200 bg-gradient-to-br from-orange-100/70 via-blue-50 to-violet-100/80 py-10 sm:rounded-[48px]">
          <div className="container-x">
            <Checkout />
          </div>
        </div>
      </section>
    </>
  );
}
