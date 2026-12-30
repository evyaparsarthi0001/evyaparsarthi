import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock, FileText, IndianRupee, Landmark, Lightbulb, Users } from "lucide-react";
import { Faq, LeadForm } from "@/components/interactive";
import { Breadcrumbs, FaqJsonLd, ServiceJsonLd } from "@/components/JsonLd";
import { PayButton } from "@/components/PayButton";
import { CtaBanner } from "@/components/sections";
import { SectionHeading, WhatsAppIcon } from "@/components/ui";
import { serviceId, servicePath } from "@/lib/payments";
import { serviceDetails } from "@/lib/serviceDetails";
import { registrationServices, waLink } from "@/lib/site";

const find = (slug: string) => {
  const s = registrationServices.find((x) => serviceId(x.name) === slug);
  const d = serviceDetails[slug];
  return s && d ? { s, d } : undefined;
};

export function generateStaticParams() {
  return registrationServices.map((s) => ({ service: serviceId(s.name) }));
}

export async function generateMetadata({ params }: PageProps<"/business-registration-services/[service]">): Promise<Metadata> {
  const { service } = await params;
  const x = find(service);
  if (!x) return {};
  return { title: x.d.title, description: x.d.description };
}

export default async function ServicePage({ params }: PageProps<"/business-registration-services/[service]">) {
  const { service } = await params;
  const x = find(service);
  if (!x) notFound();
  const { s, d } = x;
  const amount = Number(s.price.match(/[\d,]+/)![0].replace(/,/g, ""));
  const path = servicePath(s.name);

  const facts = [
    { icon: IndianRupee, label: "Our fee", value: s.price, tone: "bg-blue-100 text-blue-700" },
    { icon: Clock, label: "Our usual time", value: s.time ?? "Ask us", tone: "bg-orange-100 text-orange-700" },
    { icon: Users, label: "Where", value: "All India, online", tone: "bg-emerald-100 text-emerald-700" },
  ];

  return (
    <>
      <Breadcrumbs trail={[["Business registrations", "/business-registration-services"], [s.name, path]]} />
      <ServiceJsonLd name={s.name} description={d.description} path={path} offers={[{ name: s.name, price: amount }]} />
      <FaqJsonLd items={d.faqs} />

      <section className="px-3 pt-3 sm:px-6 sm:pt-6">
        <div className="relative mx-auto max-w-7xl overflow-clip rounded-[32px] bg-gradient-to-br from-navy via-brand to-violet-700 pt-10 pb-20 text-white sm:rounded-[48px]">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-fuchsia-400/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-accent/35 blur-3xl" />
          <div className="container-x relative">
            <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-sm text-blue-100">
              <Link href="/business-registration-services" className="font-semibold hover:text-white">All registrations</Link>
              <span aria-hidden>/</span>
              <span aria-current="page">{s.name}</span>
            </nav>
            <span className="inline-block rounded-full bg-accent px-3 py-1.5 text-xs font-extrabold tracking-wider text-navy uppercase">{s.category}</span>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{s.name}</h1>
            <p className="mt-5 max-w-2xl text-lg text-blue-100">{s.text}</p>
            <div className="mt-8 flex flex-wrap items-start gap-3">
              <a href={waLink(`Hi, I want ${s.name} (${s.price}). Please share the document list.`)} target="_blank" rel="noopener" className="btn btn-wa"><WhatsAppIcon /> Ask on WhatsApp</a>
              <a href="#documents" className="btn btn-ghost-light">See documents</a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-x relative z-10 -mt-10">
        <dl className="grid gap-4 sm:grid-cols-3">
          {facts.map((f) => (
            <div key={f.label} className="card flex items-center gap-4 p-5 shadow-lg">
              <span className={`icon-tile grid h-12 w-12 shrink-0 place-items-center rounded-full ${f.tone}`}><f.icon className="h-6 w-6" /></span>
              <div>
                <dt className="text-xs font-bold tracking-wider text-muted uppercase">{f.label}</dt>
                <dd className="font-extrabold text-navy">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-16">
        <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-12">
            <div>
              {d.intro.map((t) => <p key={t} className="mb-4 text-[17px] leading-relaxed text-muted">{t}</p>)}
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-navy">Who needs it</h2>
              <ul className="mt-5 grid gap-3">
                {d.who.map((t) => <li key={t} className="flex gap-3 text-[16px] text-ink"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />{t}</li>)}
              </ul>
            </div>

            <div id="documents" className="scroll-mt-32 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 to-white p-7">
              <h2 className="text-2xl font-extrabold text-navy">Documents you need</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {d.documents.map((t) => <li key={t} className="flex gap-3 text-[15px] text-ink"><FileText className="mt-0.5 h-5 w-5 shrink-0 text-brand" />{t}</li>)}
              </ul>
              <p className="mt-5 text-sm text-muted">Your case may need something extra. We confirm the final list on WhatsApp before we start.</p>
            </div>

            <div>
              <h2 className="text-2xl font-extrabold text-navy">How it works</h2>
              <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                {d.steps.map((t, i) => (
                  <li key={t} className="card flex items-center gap-4 p-4 font-semibold text-ink">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent font-extrabold text-navy">{i + 1}</span>{t}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-7">
              <h2 className="flex items-center gap-3 text-2xl font-extrabold text-navy"><Landmark className="h-6 w-6 text-emerald-700" /> Government fee</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink">{d.govtFee}</p>
            </div>

            <div className="rounded-3xl border border-orange-200 bg-orange-50 p-7">
              <h2 className="flex items-center gap-3 text-2xl font-extrabold text-navy"><Lightbulb className="h-6 w-6 text-orange-700" /> Good to know</h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[16px] leading-relaxed text-ink marker:text-orange-600">
                {d.goodToKnow.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>

            <p className="text-xs text-muted">General information, not legal or tax advice. Rules and government fees were checked in December 2026 and can change. We are a private service provider, not a government office.</p>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-36 lg:self-start">
            <div className="rounded-3xl bg-navy p-7 text-center text-white">
              <p className="text-sm font-bold text-blue-200">{s.name}</p>
              <p className="mt-1 text-4xl font-extrabold">{s.price.split(" ")[0]}</p>
              {s.price.includes(" ") && <p className="text-sm font-semibold text-blue-200">{s.price.slice(s.price.indexOf(" ") + 1)}</p>}
              <PayButton item={service} amount={amount} className="btn btn-accent mt-5 w-full" />
            </div>
            <LeadForm title="Get a free callback" compact defaultService={s.name} />
          </aside>
        </div>
      </section>

      <section className="bg-paper py-16">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow="FAQ" title={`${s.name}: common questions`} />
          <Faq items={d.faqs} columns={1} />
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <h2 className="mb-6 text-center text-2xl font-extrabold text-navy">Often needed together</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {d.related.map((r) => {
              const o = registrationServices.find((y) => serviceId(y.name) === r)!;
              return (
                <Link key={r} href={servicePath(o.name)} className="card card-hover flex items-center justify-between gap-3 p-5">
                  <span><span className="block font-extrabold text-navy">{o.name}</span><span className="text-sm text-muted">{o.price}</span></span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-brand" />
                </Link>
              );
            })}
          </div>
          <div className="mt-8 text-center"><Link href="/business-registration-services" className="btn btn-outline">See all 16 services</Link></div>
        </div>
      </section>

      <section className="container-x pb-20"><CtaBanner title="Selling online too?" sub="We can manage your Amazon, Flipkart, Myntra and Meesho accounts as well." /></section>
    </>
  );
}
