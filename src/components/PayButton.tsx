"use client";

import { useState } from "react";
import { Check, CreditCard, Share2 } from "lucide-react";
import { waLink } from "@/lib/site";
import { payLink, rupees } from "@/lib/payments";

/* Opens the Razorpay page for exactly this item. With no page, it opens WhatsApp.
   "Share payment link" sends the same page to someone else to pay. */
export function PayButton({ item, amount, className, code }: { item: string; amount: number; className: string; code?: string }) {
  /* A discounted amount must never open the full price page. */
  const link = code ? undefined : payLink(item);
  const [copied, setCopied] = useState(false);

  async function share(url: string) {
    try {
      if (navigator.share) {
        await navigator.share({ title: "E Vyapar Sarthi payment", text: `Pay ${rupees(amount)} to E Vyapar Sarthi:`, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      /* Closing the share sheet is not an error. Anything else: show the link to copy. */
      if ((e as Error).name !== "AbortError") window.prompt("Copy this payment link", url);
    }
  }

  return (
    <>
      <a href={link ?? waLink(`Hi, I want to pay ${rupees(amount)} for ${item.replace(/-/g, " ")}${code ? ` with code ${code}` : ""}.`)} target="_blank" rel="noopener" className={className}>
        <CreditCard className="h-4 w-4" /> {link ? `Pay ${rupees(amount)}` : `Pay ${rupees(amount)} on WhatsApp`}
      </a>
      {link && (
        <button type="button" onClick={() => share(link)} className="relative mx-auto mt-3 flex cursor-pointer items-center gap-1.5 text-sm font-semibold underline underline-offset-4 opacity-80 hover:opacity-100">
          {copied ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
          <span aria-live="polite">{copied ? "Link copied" : "Share payment link"}</span>
        </button>
      )}
    </>
  );
}
