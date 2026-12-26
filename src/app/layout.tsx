/**
 * Root layout: fonts, global metadata, Organization + WebSite JSON-LD,
 * the preloader, header/footer, smooth scroll and route transitions.
 */
import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Allura } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { siteConfig } from "@/site.config";
import { organizationLd, websiteLd } from "@/lib/jsonld";
import { themes } from "@/lib/themes";
import { JsonLd } from "@/components/ui/JsonLd";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { RouteTransition } from "@/components/layout/RouteTransition";
import { Preloader } from "@/components/layout/Preloader";

// Self-hosted, subset woff2 with size-adjusted fallbacks (no layout shift).
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-schibsted",
  display: "swap",
});
// Signature face for the preloader name reveal only.
const allura = Allura({ subsets: ["latin"], weight: "400", variable: "--font-signature", display: "block" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: Websites & online stores that rank on Google and get cited by AI`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  formatDetection: { telephone: false, email: false, address: false },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: themes.paper.base },
    { media: "(prefers-color-scheme: dark)", color: themes.ink.base },
  ],
  colorScheme: "light dark",
};

/*
 * Runs before first paint:
 *  - decides whether the preloader plays (home page, first visit this
 *    session, no #section in the URL, motion allowed); otherwise hides it
 *    via `cc-no-preload`.
 *  - marks the screen as "covered" so hero reveals wait for the preloader.
 *  - applies the colour theme: the visitor's saved choice (localStorage
 *    "cc-theme"), otherwise their system setting, so there is no flash.
 */
const bootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('cc-theme');if(t!=='paper'&&t!=='ink'){t=matchMedia('(prefers-color-scheme: dark)').matches?'ink':'paper'}d.setAttribute('data-theme',t)}catch(e){}try{var d=document.documentElement;var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(location.pathname!=='/'||location.hash||r||sessionStorage.getItem('cc-preloaded')){d.classList.add('cc-no-preload')}else{window.__ccCovered=true}}catch(e){document.documentElement.classList.add('cc-no-preload')}})();`;

const beacon = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" data-theme={siteConfig.theme} className={`${schibsted.variable} ${allura.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
        <JsonLd data={[organizationLd(), websiteLd()]} />
      </head>
      <body className="bg-base font-sans text-fg">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <Header />
        <main id="main" className="relative">
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
        <SmoothScroll />
        <RouteTransition />
        {beacon && (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            strategy="afterInteractive"
            data-cf-beacon={JSON.stringify({ token: beacon })}
          />
        )}
      </body>
    </html>
  );
}
