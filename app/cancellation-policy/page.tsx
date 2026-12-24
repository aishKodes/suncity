import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description:
    "Cancellation guidance for Hotel The Suncity room reservations and events.",
  alternates: { canonical: "/cancellation-policy/" },
};
export default function CancellationPage() {
  return (
    <PolicyPage
      eyebrow="Changing your plans"
      title="Cancellation Policy"
      summary="The terms that apply depend on the reservation or event agreement you receive."
      sections={[
        {
          heading: "Room reservations",
          paragraphs: [
            "Please refer to the cancellation, amendment, payment and no-show terms shown by our booking partner before confirming a room. The terms shown for your selected rate and included in your confirmation are the terms that apply.",
          ],
        },
        {
          heading: "Existing bookings",
          paragraphs: [
            "For help with a confirmed booking, contact the hotel with the guest name, stay dates and booking reference. Do not send payment-card details by email or enquiry form.",
          ],
        },
        {
          heading: "Events and functions",
          paragraphs: [
            "Event cancellation, date-change and refund terms depend on the written proposal or agreement issued for that occasion. Please speak with the events team about the terms attached to your booking.",
          ],
        },
      ]}
    />
  );
}
