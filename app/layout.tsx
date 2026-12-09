import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Analytics from "@/components/Analytics";
import JsonLd from "@/components/JsonLd";
import RevealObserver from "@/components/RevealObserver";
import CursorFX from "@/components/CursorFX";
import { SITE_URL } from "@/data/site";
import { localBusinessLd, organizationLd, websiteLd } from "@/lib/seo";
import WebMcp from "@/components/WebMcp";
import NavProgress from "@/components/NavProgress";
import MobileCta from "@/components/MobileCta";

const inter = localFont({
  src: "./fonts/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "400 600",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "THERMODRAIN Tanks & Vessels",
  description: "FRP, dual laminate and fluoropolymer-lined process equipment for corrosive industries.",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#2E4176", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Turn on scroll reveal only when JavaScript runs and the user has not asked for reduced motion. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("js-reveal")`,
          }}
        />
      </head>
      <body>
        <noscript>
          <style>{`.img-fade{opacity:1!important}`}</style>
        </noscript>
        <NavProgress />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <MobileCta />
        <WhatsAppButton />
        <Analytics />
        <RevealObserver />
        <CursorFX />
        <JsonLd data={organizationLd} />
        <JsonLd data={localBusinessLd} />
        <JsonLd data={websiteLd} />
        <WebMcp />
      </body>
    </html>
  );
}
