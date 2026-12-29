import type { Metadata } from "next";
import { Checkout } from "@/components/Checkout";
import { SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pay Online",
  description: "Pay E Vyapar Sarthi online. Choose account management, brand store, listings, GST or registration services, apply a discount code and see your total.",
};

export default function PaymentPage() {
  return (
    <section className="px-3 py-6 sm:px-6">
      <div className="mx-auto max-w-7xl overflow-clip rounded-[32px] border border-blue-200 bg-gradient-to-br from-orange-100/70 via-blue-50 to-violet-100/80 py-14 sm:rounded-[48px]">
        <div className="container-x">
          <SectionHeading eyebrow="Payment" title="Choose what you are paying for" sub="Tick your services, add a discount code if you have one, and see your total." />
          <Checkout />
        </div>
      </div>
    </section>
  );
}
