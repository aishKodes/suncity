import {
  GuestAlbum,
  GuestFeedback,
  GuestReviews,
} from "@/components/GuestReviews";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Guest Reviews & Guest Experiences",
  description:
    "See the guest photo album, read reviews of Hotel The Suncity in Bhubaneswar and share feedback directly with the Group General Manager.",
  path: "/guest-reviews/",
});
export default function ReviewsPage() {
  return (
    <main id="main-content">
      <GuestReviews full />
      <GuestAlbum full />
      <GuestFeedback />
    </main>
  );
}
