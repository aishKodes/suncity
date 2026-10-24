import { ServiceDetail } from "@/components/ServiceDetail";
import { pageMetadata } from "@/content/metadata";
import { services } from "@/content/site-content";

const service = services.find(
  (item) => item.slug === "banquet-hall-bhubaneswar",
)!;

export const metadata = pageMetadata({
  title: "Banquet Hall & Wedding Venue in Bhubaneswar",
  description: service.summary,
  path: service.href,
  image: service.image,
});

export default function BanquetPage() {
  return <ServiceDetail service={service} />;
}
