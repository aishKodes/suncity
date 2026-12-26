import { tourPath, tours } from "@/content/tours";
import type { MetadataRoute } from "next";
import { localPages, posts, rooms, services } from "@/content/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://hotelthesuncity.com";
  const core: MetadataRoute.Sitemap = [
    {
      url: "https://hotelthesuncity.com/",
      changeFrequency: "weekly",
      priority: 1,
    },
    { url: `${base}/rooms/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/our-services/`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/about-us/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/gallery/`, changeFrequency: "monthly", priority: 0.7 },
    {
      url: `${base}/near-by-tourists-attractions/`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    { url: `${base}/news/`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/contact-us/`, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${base}/hotels-in-patrapada-bhubaneswar/`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${base}/business-hotel-in-bhubaneswar/`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${base}/family-hotel-in-bhubaneswar/`,
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${base}/wedding-venue-in-bhubaneswar/`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/privacy-policy/`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${base}/terms-conditions/`,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${base}/cancellation-policy/`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
  const detail: MetadataRoute.Sitemap = [
    "/sightseeing-tours/",
    ...tours.map((t) => tourPath(t.id)),
    "/guest-reviews/",
    ...rooms.map((room) => room.href),
    ...services.map((service) => service.href),
    ...Object.keys(localPages).map((slug) => `/${slug}/`),
    ...posts.map((post) => post.path),
  ].map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));
  return [...core, ...detail];
}
