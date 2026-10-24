import type { Metadata } from "next";

export function pageMetadata({
  title,
  description,
  path,
  image = "/images/originals/reception/reception-wide.jpg",
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title: `${title} | Hotel The Suncity`,
      description,
      url: path,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Hotel The Suncity`,
      description,
      images: [image],
    },
  };
}
