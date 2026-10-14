import React from "react";
import { Metadata } from "next";
import BlogClient from "./BlogClient";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.calgirlanjali.in";

export const metadata: Metadata = {
  title: "Blog & Pune Escort Guides | Anjali Escort Service",
  description: "Read verified guides, safety recommendations, area overviews, and booking tips for call girls and escort services in Pune.",
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: "Blog & Pune Escort Guides | Anjali Escort Service",
    description: "Read verified guides, safety recommendations, area overviews, and booking tips for call girls and escort services in Pune.",
    url: `${siteUrl}/blog`,
    siteName: "Anjali Escort Service",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Pune Escort Guides | Anjali Escort Service",
    description: "Read informative articles, practical guides, and safety tips for escort services in Pune.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": siteUrl,
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog & Guides",
      "item": `${siteUrl}/blog`,
    },
  ],
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />
      <BlogClient />
    </>
  );
}