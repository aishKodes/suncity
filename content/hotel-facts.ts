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
const whatsapp =
  process.env.NEXT_PUBLIC_HOTEL_WHATSAPP?.replace(/[^0-9]/g, "") ||
  "919937829504";
if (!/^[1-9][0-9]{7,14}$/.test(whatsapp))
  throw new Error("Use an international WhatsApp number with country code.");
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
    source: "existing-site",
  } satisfies SourcedValue<string>,
  phoneHref: "tel:+919937829504",
  reception: { value: "+91 674 247 0355", href: "tel:+916742470355" },
  alternate: { value: "+91 98232 59841", href: "tel:+919823259841" },
  whatsappHref: whatsappLink(
    "Hello Hotel The Suncity, I would like to make an enquiry.",
  ),
  emails: [
    {
      value: "reservationhotelsuncity@gmail.com",
      verified: true,
      source: "existing-site",
    },
    {
      value: "ggmsuncity@gmail.com",
      verified: true,
      source: "existing-site",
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
    "https://www.google.com/maps/search/?api=1&query=Hotel%20The%20Suncity%20Patrapada%20Bhubaneswar%20751019",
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
