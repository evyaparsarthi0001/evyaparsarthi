import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { Faq } from "@/components/interactive";
import { Breadcrumbs, FaqJsonLd, JsonLd, orgId } from "@/components/JsonLd";
import { CtaBanner } from "@/components/sections";
import { DonateCard } from "@/components/DonateCard";
import { PageHero } from "@/components/ui";
import { ImageChecker, ImageTool } from "@/components/tools/ImageTools";
import { LabelCrop, PdfMerge, PdfSplit } from "@/components/tools/PdfTools";
import { toolBySlug, tools } from "@/lib/tools";
import { toolStyle } from "@/lib/toolStyle";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tools/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const t = toolBySlug(slug);
  if (!t) return {};
  return { title: t.seoTitle, description: t.description };
}

const views: Record<string, React.ReactNode> = {
  "image-tool": <ImageTool />,
  "marketplace-image-checker": <ImageChecker />,
  "pdf-merge": <PdfMerge />,
  "pdf-split": <PdfSplit />,
  "label-crop": <LabelCrop />,
};

export default async function ToolPage({ params }: PageProps<"/tools/[slug]">) {
  const { slug } = await params;
  const t = toolBySlug(slug);
  if (!t) notFound();
  return (
    <>
      <Breadcrumbs trail={[["Seller tools", "/tools"], [t.title, `/tools/${t.slug}`]]} />
      <FaqJsonLd items={t.faqs} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: t.title,
          description: t.description,
          url: `${site.url}/tools/${t.slug}`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Any",
          offers: { "@type": "Offer", price: 0, priceCurrency: "INR" },
          publisher: { "@id": orgId },
        }}
      />
      <PageHero eyebrow={t.group} title={t.title} sub={t.intro} />
      <section className="py-14">
        <div className="container-x">
          <Link href="/tools" className="mb-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand"><ArrowLeft className="h-4 w-4" /> All tools</Link>
          {views[t.slug]}
          <DonateCard />
          <div className={`mt-12 rounded-2xl p-6 ${toolStyle[t.group].head}`}>
            <p className="mb-3 flex items-center gap-2 font-extrabold text-navy"><Lightbulb className="h-5 w-5 text-accent-dark" /> Tips</p>
            <ul className="list-disc space-y-1.5 pl-5 text-[15px] text-ink">
              {t.tips.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
          <div className="mt-12 grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="mb-5 text-xl font-extrabold text-navy">How to use it</h2>
              <ol className="grid gap-3">
                {t.steps.map((x, i) => (
                  <li key={x} className="card flex items-center gap-4 p-4 text-[15px] font-semibold text-ink">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent font-extrabold text-navy">{i + 1}</span>{x}
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="mb-5 text-xl font-extrabold text-navy">Common questions</h2>
              <Faq items={t.faqs} columns={1} />
            </div>
          </div>
          <h2 className="mt-12 mb-5 text-xl font-extrabold text-navy">More tools</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tools.filter((x) => x.slug !== t.slug).map((x) => (
              <Link key={x.slug} href={`/tools/${x.slug}`} className={`card card-hover flex items-center justify-between gap-3 p-4 text-sm font-bold text-navy`}>
                {x.title}
                <ArrowRight className={`h-4 w-4 shrink-0 ${toolStyle[x.group].icon}`} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="container-x pb-20"><CtaBanner title="Need help with your marketplace account?" sub="Our team handles listings, ads, orders and compliance so you can focus on the product." /></section>
    </>
  );
}
