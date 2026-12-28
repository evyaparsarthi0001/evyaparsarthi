import type { Metadata } from "next";
import { Inter, Poppins, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { ChannelBanner } from "@/components/ChannelBanner";
import { Header } from "@/components/Header";
import { TestPayBar } from "@/components/TestPayBar";
import { Footer } from "@/components/Footer";
import { FloatingWidgets } from "@/components/FloatingWidgets";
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
    "E Vyapar Sarthi manages seller accounts on Amazon, Flipkart, Myntra and Meesho: listings, ads, operations and reports, plus GST, company registration and tax filing.",
  alternates: { canonical: "./" },
  openGraph: {
    siteName: site.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  alternateName: ["Evyapar Sarthi", "EVyapar Sarthi", "evyaparsarthi"],
  url: site.url,
  logo: `${site.url}/brand/logo-mark.png`,
  description: "Account management for Amazon, Flipkart, Myntra and Meesho sellers, plus GST, registrations and tax filing.",
  areaServed: { "@type": "Country", name: "India" },
  priceRange: "₹500 - ₹9,500",
  telephone: "+918986943353",
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: "4th Floor, J&Sons Residence, Bargain Road, near Ganga Hospital, Bargain Village", addressLocality: "Ranchi", addressRegion: "Jharkhand", postalCode: "834009", addressCountry: "IN" },
  sameAs: [site.social.instagram, site.social.facebook],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} ${devanagari.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Header />
        <TestPayBar />
        <ChannelBanner />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWidgets />
      </body>
    </html>
  );
}
