import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/ServiceDetail";
import { pageMetadata } from "@/content/metadata";
import { services } from "@/content/site-content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services
    .filter((service) => service.slug !== "banquet-hall-bhubaneswar")
    .map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  return pageMetadata({
    title: `${service.name} in Bhubaneswar`,
    description: service.summary,
    path: service.href,
    image: service.image,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return <ServiceDetail service={service} />;
}
