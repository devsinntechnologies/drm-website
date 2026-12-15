import React from "react";
import type { Metadata } from "next";
import Script from "next/script";
import { Poppins, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";
import JsonLd from "@/components/seo/JsonLd";
import MotionSystem from "@/components/common/MotionSystem";
import { SITE_URL, organizationJsonLd } from "@/lib/seo";
import AdTracking from "@/components/analytics/AdTracking";
import { GA_ID, GOOGLE_ADS_ID, META_PIXEL_ID } from "@/lib/tracking";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "POS Software for Retail, Restaurants & Growing Businesses | DigiNizam",
    template: "%s",
  },
  description:
    "DigiNizam POS software helps businesses manage billing, inventory, orders and daily operations from one platform. Explore the solution and book a demo.",
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon0.svg", type: "image/svg+xml" },
      { url: "/icon1.png", type: "image/png", sizes: "96x96" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "POS Software for Retail, Restaurants & Growing Businesses | DigiNizam",
    description:
      "DigiNizam POS software helps businesses manage billing, inventory, orders and daily operations from one platform.",
    url: SITE_URL,
    siteName: "DigiNizam",
    type: "website",
    images: [
      {
        url: "/og-logo.png",
        width: 1200,
        height: 1200,
        alt: "DigiNizam",
      },
    ],
  },
  twitter: {
    card: "summary",
    images: ["/og-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col m-0 p-0 overflow-x-hidden bg-background text-foreground">
        {/*
          Ad and analytics tags load right after hydration (not at idle) so a visitor
          who taps WhatsApp or the demo button within the first seconds is still
          counted and the ad click id (gclid / fbclid) is stored. They never block
          first render. Google Ads and the Meta Pixel only load when their IDs are set.
        */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', '${GA_ID}');${GOOGLE_ADS_ID ? `\ngtag('config', '${GOOGLE_ADS_ID}');` : ""}`}
        </Script>
        {META_PIXEL_ID ? (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`}
          </Script>
        ) : null}
        <AdTracking />
        <Script id="clarity-init" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "y0pl00mkld");`}
        </Script>
        <MotionSystem>
          <Navbar />
          <main className="flex-1">{children}</main>
          <FloatingWidgets />
          <Footer />
          <JsonLd data={organizationJsonLd} />
        </MotionSystem>
      </body>
    </html>
  );
}
