import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/JsonLd";
import { BlogList } from "@/components/BlogList";
import { Opportunity } from "@/components/Opportunity";
import { CtaBanner } from "@/components/sections";
import { PageHero, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Seller Guides: Amazon, Flipkart, Meesho",
  description: "Free guides for Indian online sellers: how to sell on Amazon, Flipkart, Myntra and Meesho, list products, run ads, cut returns and handle GST.",
};

export default function BlogPage() {
  return (
    <>
      <Breadcrumbs trail={[["Blog", "/blog"]]} />
      <PageHero eyebrow="Blog" title={<>India is shopping online. <span className="text-gradient">Is your business there?</span></>} sub="Real numbers, real seller stories and practical guides for Amazon, Flipkart, Myntra and Meesho.">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#articles" className="btn btn-accent">Read the guides</a>
          <Link href="/contact-us" className="btn btn-ghost-light">Get a free audit</Link>
        </div>
      </PageHero>
      <Opportunity />
      <section id="articles" className="scroll-mt-32 py-20">
        <div className="container-x">
          <SectionHeading eyebrow="Latest articles" title="Learn how to sell better" />
          <BlogList />
        </div>
      </section>
      <section className="container-x pb-20"><CtaBanner title="Want help applying these ideas?" sub="Get a free audit of your seller account." /></section>
    </>
  );
}
