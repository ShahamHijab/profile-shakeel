import type { Metadata } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import Nav from "@/components/navigation/Nav";
import Footer from "@/components/navigation/Footer";

const display = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: `${site.name} | ${site.specialty} in ${site.city}`, template: `%s | ${site.name}` },
  description: `${site.name}, consultant cardiologist in ${site.city}. Request a consultation through WhatsApp.`,
  openGraph: { title: `${site.name} | ${site.specialty}`, description: site.tagline, type: "website" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  name: site.name,
  medicalSpecialty: "Cardiovascular",
  url: site.siteUrl,
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "PK" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="grain" aria-hidden />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-bone focus:px-4 focus:py-2 focus:text-obsidian">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
