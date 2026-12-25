import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  // Keep review subdomains out of search while retaining the hotel's canonicals.
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/weddings-events/",
        destination: "/our-services/banquet-hall-bhubaneswar/",
        permanent: true,
      },
      {
        source: "/dining/",
        destination: "/our-services/restaurant/",
        permanent: true,
      },
      {
        source: "/explore-bhubaneswar/",
        destination: "/near-by-tourists-attractions/",
        permanent: true,
      },
      { source: "/booking/", destination: "/rooms/", permanent: true },
      { source: "/rooms-list-view/", destination: "/rooms/", permanent: true },
      {
        source: "/rooms-sidebar-filter/",
        destination: "/rooms/",
        permanent: true,
      },
      { source: "/all-items/", destination: "/rooms/", permanent: true },
      {
        source: "/privacy-policys/",
        destination: "/privacy-policy/",
        permanent: true,
      },
      {
        source: "/restaurant/",
        destination: "/our-services/restaurant/",
        permanent: true,
      },
      { source: "/events/", destination: "/our-services/", permanent: true },
      {
        source: "/events/category/:path*",
        destination: "/our-services/conference-hall-bhubaneswar/",
        permanent: true,
      },
      {
        source: "/events/:path*",
        destination: "/our-services/",
        permanent: true,
      },
      { source: "/2023/", destination: "/news/", permanent: true },
      { source: "/2023/12/", destination: "/news/", permanent: true },
      { source: "/2024/", destination: "/news/", permanent: true },
      { source: "/2024/03/", destination: "/news/", permanent: true },
      { source: "/2024/05/", destination: "/news/", permanent: true },
      { source: "/2024/07/", destination: "/news/", permanent: true },
      { source: "/new/about-us/", destination: "/about-us/", permanent: true },
      { source: "/new/rooms/", destination: "/rooms/", permanent: true },
      {
        source: "/new/contact-us/",
        destination: "/contact-us/",
        permanent: true,
      },
      {
        source: "/near-by-tourists-attractions/contact-us/",
        destination: "/contact-us/",
        permanent: true,
      },
      { source: "/category/:path*", destination: "/news/", permanent: true },
      { source: "/categories/:path*", destination: "/news/", permanent: true },
      { source: "/tag/:path*", destination: "/news/", permanent: true },
      { source: "/author/:path*", destination: "/news/", permanent: true },
      {
        source: "/ts_amenities/restaurant/",
        destination: "/our-services/restaurant/",
        permanent: true,
      },
      {
        source: "/ts_amenities/:path*",
        destination: "/our-services/",
        permanent: true,
      },
      { source: "/testimonials/", destination: "/about-us/", permanent: true },
      { source: "/team/", destination: "/about-us/", permanent: true },
      { source: "/portfolio-01/", destination: "/gallery/", permanent: true },
      { source: "/ba-checkout/", destination: "/rooms/", permanent: true },
      {
        source: "/confirmation-2/",
        destination: "/contact-us/",
        permanent: true,
      },
      {
        source: "/admin-confirmation-2/",
        destination: "/contact-us/",
        permanent: true,
      },
      {
        source: "/ba-my-account/",
        destination: "/contact-us/",
        permanent: true,
      },
      {
        source: "/my-account-2/",
        destination: "/contact-us/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
