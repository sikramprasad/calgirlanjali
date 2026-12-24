import { MetadataRoute } from "next";
import { initialProductsData } from "./product/productsData";
import { puneLocations } from "./location/locationsData";
import { blogPosts } from "./blog/blogData";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.calgirlanjali.in";
const SITE_UPDATED_DATE = new Date("2026-12-24T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${siteUrl}/location`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${siteUrl}/product`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${siteUrl}/blog`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/contact`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/helpSupport`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}/privacyPolicy`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/terms-conditions`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/disclaimer`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${siteUrl}/security`,
      lastModified: SITE_UPDATED_DATE,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  const locationRoutes: MetadataRoute.Sitemap = puneLocations.map((loc) => ({
    url: `${siteUrl}/location/${loc.slug}`,
    lastModified: SITE_UPDATED_DATE,
    changeFrequency: "daily",
    priority: 0.9,
  }));

  const productRoutes: MetadataRoute.Sitemap = initialProductsData.map((product) => ({
    url: `${siteUrl}/product/${product.id}`,
    lastModified: SITE_UPDATED_DATE,
    changeFrequency: "daily",
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: SITE_UPDATED_DATE,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...locationRoutes, ...productRoutes, ...blogRoutes];
}
