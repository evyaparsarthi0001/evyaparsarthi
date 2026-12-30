import { site } from "@/lib/site";

/* Structured data: tells Google what each page is about. It is not visible on the page. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const orgId = `${site.url}/#organization`;

/* The path to this page, shown by Google above the result. Home is added automatically. */
export function Breadcrumbs({ trail }: { trail: [name: string, path: string][] }) {
  const items = [["Home", "/"], ...trail];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + (path === "/" ? "" : path) })),
      }}
    />
  );
}

export function FaqJsonLd({ items }: { items: { q: string; a: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }}
    />
  );
}

export function ServiceJsonLd({ name, description, path, area = "India", offers = [] }: { name: string; description: string; path: string; area?: string; offers?: { name: string; price: number }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        name,
        serviceType: name,
        description,
        url: site.url + path,
        provider: { "@id": orgId },
        areaServed: area,
        ...(offers.length > 0 && { offers: offers.map((o) => ({ "@type": "Offer", name: o.name, price: o.price, priceCurrency: "INR", url: site.url + path })) }),
      }}
    />
  );
}
