import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { SITE } from "@/lib/site";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#091836" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `TechArima | ${SITE.tagline}`, template: "%s | TechArima" },
  description: SITE.descriptor,
  applicationName: "TechArima",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "TechArima", title: `TechArima | ${SITE.tagline}`, description: SITE.descriptor, url: SITE.url },
  twitter: { card: "summary_large_image", title: `TechArima | ${SITE.tagline}`, description: SITE.descriptor },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE.url}/#org`, name: "TechArima", url: SITE.url, slogan: SITE.tagline, description: SITE.descriptor },
    { "@type": "WebSite", "@id": `${SITE.url}/#site`, url: SITE.url, name: "TechArima", publisher: { "@id": `${SITE.url}/#org` } },
  ],
};

// Runs before first paint: saved choice wins, otherwise follow the operating system. Avoids a light/dark flash.
const themeScript = `try{var t=localStorage.getItem('ta-theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:bg-brand focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
