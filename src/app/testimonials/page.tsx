import type { Metadata } from "next";
import { CtaBanner } from "@/components/sections";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Client Reviews",
  description: "Reviews from sellers who work with E Vyapar Sarthi.",
  robots: { index: false },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero eyebrow="Reviews" title="Client reviews are coming soon" sub="We are a new team and we only publish real reviews from real clients, with their permission." />
      <section className="container-x py-20"><CtaBanner title="Want to be our first success story?" /></section>
    </>
  );
}
