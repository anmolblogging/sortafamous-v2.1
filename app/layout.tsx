import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import { CONSENT_VERSION } from "@/lib/consent";
import { GA_MEASUREMENT_ID, GTM_ID, SITE_URL, ogDefaults, organizationSchema } from "@/lib/site";
import { websiteSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";
import { ContactClickTracking } from "@/components/ContactClickTracking";
import { CookieConsent } from "@/components/CookieConsent";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2ece0",
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sorta Famous · 360° Marketing & PR Agency in India",
    template: "%s · Sorta Famous",
  },
  description:
    "Fame is earned. We manage the rest. Insight led 360° marketing, PR, brand, social and content, visibility that lasts longer than the news cycle.",
  openGraph: {
    ...ogDefaults,
    title: "Sorta Famous · 360° Marketing & PR Agency",
    description:
      "Visibility that lasts longer than the news cycle, no clout chasing, just status with substance.",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geist.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <noscript>
          <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
        </noscript>
        {/* Hides the intro loader before first paint on repeat views in a session. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("sf:intro-seen")==="1")document.documentElement.dataset.introSeen="1"}catch(e){}`,
          }}
        />
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [organizationSchema, websiteSchema] }} />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        {/* Google Consent Mode v2: everything denied until the visitor chooses
            (cookie sf_consent, see lib/consent.ts). Must run before the config. */}
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            var c = null;
            try { var m = document.cookie.match(/(?:^|; )sf_consent=([^;]*)/); if (m) c = JSON.parse(decodeURIComponent(m[1])); } catch (e) {}
            if (c && c.v !== ${CONSENT_VERSION}) c = null;
            var a = c && c.analytics ? 'granted' : 'denied', k = c && c.marketing ? 'granted' : 'denied';
            gtag('consent', 'default', { analytics_storage: a, ad_storage: k, ad_user_data: k, ad_personalization: k, functionality_storage: 'granted', security_storage: 'granted', wait_for_update: 500 });
            gtag('set', 'ads_data_redaction', true);
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
            // Google Tag Manager (Google Ads) loads after the consent defaults
            // above, so its tags follow the visitor's cookie choice.
            dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            (function(d){ var s = d.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_ID}'; d.head.appendChild(s); })(document);`}
        </Script>
        {/* The Meta Pixel loads only after marketing consent (lib/consent.ts). */}
        {children}
        <WhatsAppWidget />
        <ContactClickTracking />
        <CookieConsent />
      </body>
    </html>
  );
}
