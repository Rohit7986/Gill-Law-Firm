import type { Metadata, Viewport } from "next";
import { Open_Sans, Playfair_Display, Prata, Roboto_Slab } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import { practiceAreas } from "@/lib/content";
import "./globals.css";

const prata = Prata({ weight: "400", subsets: ["latin"], variable: "--font-prata", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const robotoSlab = Roboto_Slab({ subsets: ["latin"], variable: "--font-roboto-slab", display: "swap" });
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Gill Law Firm | California Attorneys in Valley Springs and Tracy",
    template: "%s | Gill Law Firm",
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    images: [{ url: "/images/law-firm-18.jpg", width: 1920, height: 1280, alt: "Gill Law Firm" }],
  },
  alternates: { canonical: "/" },
};

// Pinch zoom stays enabled (the old site blocked it).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#313e47",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: site.legalName,
  url: site.url,
  telephone: "+1-209-640-2197",
  faxNumber: "+1-209-772-7201",
  email: site.email,
  image: `${site.url}/images/law-firm-18.jpg`,
  logo: `${site.url}/images/logo-horizontal.png`,
  areaServed: "California",
  sameAs: [site.social.facebook],
  knowsAbout: practiceAreas.map((p) => p.title),
  location: site.offices.map((o) => ({
    "@type": "Place",
    name: `${site.name}, ${o.name}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: o.street,
      addressLocality: o.city,
      addressRegion: o.region,
      postalCode: o.postal,
      addressCountry: "US",
    },
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${prata.variable} ${playfair.variable} ${robotoSlab.variable} ${openSans.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
