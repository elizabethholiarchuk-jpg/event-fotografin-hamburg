import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import Script from "next/script";
import { CONSENT_DEFAULT_SCRIPT } from "@/lib/consent";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.event-fotografin-hamburg.de"),
  title: {
    template: "%s | Liza Holiarchuk",
    default: "Eventfotografin Hamburg | Liza Holiarchuk",
  },
  description: "Professionelle Eventfotografin in Hamburg für Konferenzen, Messen & Firmenveranstaltungen. Europaweit.",
  icons: {
    icon: [
      { url: "/images/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/images/favicon/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/images/favicon/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "de_DE",
    alternateLocale: ["en_US"],
    url: "https://www.event-fotografin-hamburg.de",
    siteName: "Liza Holiarchuk Event Photography",
    images: [
      {
        url: "/images/home/02-hero/01-hero.webp",
        width: 1200,
        height: 630,
        alt: "Liza Holiarchuk - Event Photographer Hamburg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="scroll-smooth">
      <head>
        {/* Consent Mode v2 defaults (all denied). Google Analytics, Clarity
            and Vercel Analytics load only after consent, see CookieBanner. */}
        <Script id="consent-default" strategy="beforeInteractive">
          {CONSENT_DEFAULT_SCRIPT}
        </Script>
      </head>
      <body className={`${inter.variable} font-sans antialiased flex flex-col min-h-screen`}>
        <Header />
        <main className="flex-grow flex flex-col pt-[72px]">
          {children}
        </main>
        <Footer />

        <CookieBanner />
      </body>
    </html>
  );
}
