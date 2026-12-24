import { GuestFeedback, GuestReviews } from "@/components/GuestReviews";
import { pageMetadata } from "@/content/metadata";

export const metadata = pageMetadata({
  title: "Guest Reviews & Feedback",
  description:
    "Read selected guest reviews of Hotel The Suncity in Bhubaneswar and share feedback directly with the hotel manager.",
  path: "/guest-reviews/",
});
export default function ReviewsPage() {
  return (
    <main id="main-content">
      <GuestReviews full />
      <GuestFeedback />
    </main>
  );
}
