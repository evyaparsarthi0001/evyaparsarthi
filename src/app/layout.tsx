import type { Metadata } from "next";
import { Inter, Poppins, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { ChannelBanner } from "@/components/ChannelBanner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
import { JsonLd, orgId } from "@/components/JsonLd";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "E Vyapar Sarthi | Amazon, Flipkart, Myntra, Meesho Experts",
    template: "%s | E Vyapar Sarthi",
  },
  description:
    "E Vyapar Sarthi (Evyapar Sarthi) manages your Amazon, Flipkart, Myntra and Meesho seller account: listings, ads, orders and reports, plus GST and registrations.",
  alternates: { canonical: "./" },
  openGraph: {
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  // let Google show large pictures and longer text from our pages
  // proves to Bing Webmaster Tools that the site is ours; keep it here
  verification: { other: { "msvalidate.01": "A2D505E985EB13EA6E737DDED1DC26D3" } },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

/* Who we are, for Google. The other spellings help it match searches for our name. */
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": orgId,
      name: site.name,
      alternateName: site.otherNames,
      url: site.url,
      logo: `${site.url}/brand/logo-mark.png`,
      image: `${site.url}/opengraph-image.jpg`,
      slogan: site.tagline,
      description: "Seller account management for Amazon, Flipkart, Myntra and Meesho, plus GST, business registrations and tax filing for online sellers in India.",
      areaServed: { "@type": "Country", name: "India" },
      knowsLanguage: ["en", "hi"],
      priceRange: "₹500 - ₹13,499",
      telephone: "+918986943353",
      email: site.email,
      address: { "@type": "PostalAddress", streetAddress: "4th Floor, J&Sons Residence, Bargain Road, near Ganga Hospital, Bargain Village", addressLocality: "Ranchi", addressRegion: "Jharkhand", postalCode: "834009", addressCountry: "IN" },
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "10:00", closes: "17:00" },
      founder: [{ "@type": "Person", name: "Shane Waris" }, { "@type": "Person", name: "Mohit Raj" }],
      knowsAbout: ["Amazon seller account management", "Flipkart seller account management", "Myntra seller account management", "Meesho supplier account management", "Marketplace advertising", "Product listing and cataloguing", "GST registration", "Trademark registration"],
      sameAs: [site.social.instagram, site.social.facebook, site.social.whatsappChannel],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      alternateName: site.otherNames,
      url: site.url,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${poppins.variable} ${devanagari.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={siteJsonLd} />
        <Header />
        <ChannelBanner />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWidgets />
      </body>
    </html>
  );
}
