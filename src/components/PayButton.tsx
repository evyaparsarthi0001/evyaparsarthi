import { CreditCard } from "lucide-react";
import { waLink } from "@/lib/site";
import { payLink, rupees } from "@/lib/payments";

/* Opens the Razorpay page for exactly this item. With no page, it opens WhatsApp. */
export function PayButton({ item, amount, className }: { item: string; amount: number; className: string }) {
  const link = payLink(item);
  return (
    <a href={link ?? waLink(`Hi, I want to pay ${rupees(amount)}.`)} target="_blank" rel="noopener" className={className}>
      <CreditCard className="h-4 w-4" /> {link ? `Pay ${rupees(amount)}` : "Message us to pay"}
    </a>
  );
}
