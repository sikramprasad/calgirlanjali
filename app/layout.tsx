import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import HeaderPage from "./components/header";
import FooterPage from "./components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.calgirlanjali.in";
const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-E7XBCDW67L";
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "";

export const metadata: Metadata = {
  title: {
    default: "Call Girls in Pune | Anjali Escort Service | 24/7 Pune & PCMC Escorts",
    template: "%s | Anjali Escort Service",
  },
  description: "Anjali Escort Service provides 100% verified call girls and independent escort services in Pune & PCMC. 24/7 Hotel outcall, zero advance, 100% Cash on Delivery & direct WhatsApp booking.",
  authors: [{ name: "Anjali Escort Service", url: siteUrl }],
  creator: "Anjali Escort Service",
  publisher: "Anjali Escort Service",
  icons: {
    icon: [{ url: "/images/logo.avif", type: "image/avif" }],
    shortcut: ["/images/logo.avif"],
    apple: [{ url: "/images/logo.avif", type: "image/avif" }],
  },
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Call Girls in Pune | Anjali Escort Service | Pune & PCMC Escorts",
    description: "Anjali Escort Service provides professional, elegant, and discreet escort services and verified call girls in Pune & PCMC. 100% Cash on delivery & 24/7 WhatsApp booking.",
    url: siteUrl,
    siteName: "Anjali Escort Service",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/firstpage.avif",
        width: 1200,
        height: 630,
        alt: "Call Girls in Pune - Anjali Escort Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Call Girls in Pune | Anjali Escort Service | Pune & PCMC Escorts",
    description: "Anjali Escort Service provides professional, elegant, and discreet escort services and verified call girls in Pune & PCMC. 100% Cash on delivery & 24/7 WhatsApp booking.",
    images: ["/images/firstpage.avif"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: googleVerification || undefined,
  },
  other: {
    "geo.region": "IN-MH",
    "geo.placename": "Pune, Maharashtra, India",
    "geo.position": "18.5204;73.8567",
    "ICBM": "18.5204, 73.8567",
    "coverage": "Pune, Maharashtra, India",
    "distribution": "Global",
    "rating": "General",
    "target": "all",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      "url": siteUrl,
      "name": "Anjali Escort Service",
      "alternateName": ["CalGirl Anjali", "Anjali Pune Escorts", "Call Girl Pune", "Cal girl Pune"],
      "description": "Premier Escort Service and Call Girls in Pune & PCMC. 100% verified independent companions available 24/7.",
      "publisher": {
        "@id": `${siteUrl}/#organization`,
      },
      "inLanguage": "en-IN",
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `${siteUrl}/product?city={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${siteUrl}/#organization`,
      "name": "Anjali Escort Service",
      "alternateName": "CalGirl Anjali",
      "url": siteUrl,
      "logo": `${siteUrl}/images/logo.avif`,
      "image": `${siteUrl}/images/firstpage.avif`,
      "description": "Verified VIP Call Girls & Escort Service in Pune, PCMC, Hinjewadi, Pune Bus Stand & Railway Station with direct WhatsApp and phone booking.",
      "telephone": "+91-9930508064",
      "priceRange": "₹₹₹",
      "currenciesAccepted": "INR",
      "paymentAccepted": "Cash, UPI, Online",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Koregaon Park / Hinjewadi / Viman Nagar / PCMC",
        "addressLocality": "Pune",
        "addressRegion": "Maharashtra",
        "postalCode": "411001",
        "addressCountry": "IN",
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 18.5204,
        "longitude": 73.8567,
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          "opens": "00:00",
          "closes": "23:59",
        },
      ],
      "areaServed": [
        "Pune",
        "PCMC",
        "Pimpri Chinchwad",
        "Hinjewadi",
        "Hinjewadi Phase 1",
        "Hinjewadi Phase 2",
        "Hinjewadi Phase 3",
        "Pune Railway Station",
        "Pune Bus Stand",
        "Swargate",
        "Swargate Bus Stand",
        "Koregaon Park",
        "Kalyani Nagar",
        "Viman Nagar",
        "Baner",
        "Baner High Street",
        "Wakad",
        "Kothrud",
        "Shivajinagar",
        "Aundh",
        "Magarpatta City",
        "Kharadi",
        "Hadapsar",
        "Pimple Saudagar",
        "Pimple Nilakh",
        "Bhosari",
        "Chakan",
        "Nigdi",
        "Akurdi",
        "Katraj",
        "Bavdhan",
        "Pune Camp",
        "Yerwada",
        "Wagholi",
        "Balewadi",
        "Pashan",
        "Chandani Chowk",
        "Deccan Gymkhana",
        "FC Road",
        "JM Road",
        "Kondhwa",
        "NIBM Road",
        "Wanowrie",
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91-9930508064",
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["English", "Hindi", "Marathi"],
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="lazyOnload"
            />
            <Script id="google-analytics" strategy="lazyOnload">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body className="min-h-full flex flex-col justify-between bg-white text-zinc-800 font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <HeaderPage />
        <main id="main-content" className="flex-1">{children}</main>
        <FooterPage />
      </body>
    </html>
  );
}
