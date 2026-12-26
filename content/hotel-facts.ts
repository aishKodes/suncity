// Use the complete property URL issued by BookingGenie, including its property ID.
// Never construct a vendor endpoint or send dates to an undocumented API.
const bookingGenieUrl = process.env.NEXT_PUBLIC_BOOKINGGENIE_URL?.trim();
if (bookingGenieUrl) {
  const url = new URL(bookingGenieUrl);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    (url.pathname === "/" && !url.search && !url.hash)
  ) {
    throw new Error(
      "Set NEXT_PUBLIC_BOOKINGGENIE_URL to the hotel’s secure property booking link.",
    );
  }
}
const whatsapp = "919937829504";
export function whatsappLink(message: string) {
  return "https://wa.me/" + whatsapp + "?text=" + encodeURIComponent(message);
}

export type SourcedValue<T> = {
  value: T;
  verified: boolean;
  source:
    "existing-site" | "existing-site-photo" | "derived" | "hotel-management";
  note?: string;
};

export const hotelFacts = {
  name: "Hotel The Suncity",
  strapline: "The art of arriving.",
  address: {
    value:
      "Beside HDFC Bank, NH-5, opposite Sani Mandir, Patrapada, Bhubaneswar, Odisha 751019",
    verified: true,
    source: "hotel-management",
  } satisfies SourcedValue<string>,
  phone: {
    value: "+91 99378 29504",
    verified: true,
    source: "hotel-management",
  } satisfies SourcedValue<string>,
  phoneHref: "tel:+" + whatsapp,
  reception: { value: "0674 2470355" },
  whatsappHref: whatsappLink(
    "Hello Hotel The Suncity, I would like to make an enquiry.",
  ),
  emails: [
    {
      value: "reservationhotelsuncity@gmail.com",
      verified: true,
      source: "hotel-management",
    },
    {
      value: "ggmsuncity@gmail.com",
      verified: true,
      source: "hotel-management",
    },
  ] satisfies SourcedValue<string>[],
  booking: {
    provider: bookingGenieUrl ? "BookingGenie" : "SwiftBook",
    url:
      bookingGenieUrl ||
      "https://www.swiftbook.io/inst/#home?propertyId=542NTxZzw7UwD5UPzfqsH1n1KziMEpuaE0OTg=&JDRN=Y",
    parameterSupportVerified: false,
  },
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Suncity%20Hotel%20Patrapada%20Bhubaneswar&query_place_id=ChIJ_____8unGToRbcDplPsJIAM",
  googleReview:
    "https://search.google.com/local/writereview?placeid=ChIJ_____8unGToRbcDplPsJIAM",
  tripadvisor:
    "https://www.tripadvisor.in/Hotel_Review-g297661-d12952894-Reviews-Hotel_the_Suncity-Bhubaneswar_Khurda_District_Odisha.html",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Hotel%20The%20Suncity%20Patrapada%20Bhubaneswar%20Odisha%20751019&t=m&z=15&output=embed&iwloc=near",
  rooms: {
    executive: {
      name: "Executive AC Room",
      legacyUrl: "/booking/suite-room/",
      size: null,
      occupancy: null,
      bed: "Double bed",
      verified: false,
      note: "Management confirmed the category. Size and occupancy require confirmation.",
    },
    premium: {
      name: "Premium AC Room",
      legacyUrl: "/booking/double-premium-rooms/",
      size: null,
      occupancy: null,
      verified: false,
    },
    superior: {
      name: "Superior AC Room",
      legacyUrl: "/booking/double-superior-rooms/",
      size: null,
      occupancy: null,
      verified: false,
    },
    nonAc: {
      name: "Standard Non-AC Room",
      legacyUrl: "/booking/non-ac-rooms/",
      size: null,
      occupancy: null,
      verified: false,
    },
  },
  venues: ["Banquet Hall", "Marriage Mandap", "Conference Hall", "Party Hall"],
  social: {
    facebook: "https://www.facebook.com/Hotel-The-Suncity-1348037301945992/",
    x: "https://twitter.com/hotelthesuncity",
    youtube: "https://www.youtube.com/channel/UCAMTQTAc7QA4SG-kFbDm9-g",
  },
} as const;

export const publicAddress = hotelFacts.address.value;
