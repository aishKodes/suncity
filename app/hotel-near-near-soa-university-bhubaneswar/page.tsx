import type { Metadata } from "next";
import { LocalHotelPage } from "@/components/LocalHotelPage";
import { localPages } from "@/content/site-content";
const page = localPages["hotel-near-near-soa-university-bhubaneswar"];
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: { canonical: "/hotel-near-near-soa-university-bhubaneswar/" },
  openGraph: {
    title: page.title,
    description: page.description,
    url: "/hotel-near-near-soa-university-bhubaneswar/",
    images: [{ url: page.image }],
  },
};
export default function Page() {
  return <LocalHotelPage page={page} />;
}
