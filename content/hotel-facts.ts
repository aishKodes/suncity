export type SourcedValue<T> = {
  value: T;
  verified: boolean;
  source: "existing-site" | "existing-site-photo" | "derived";
  note?: string;
};

export const hotelFacts = {
  name: "Hotel The Suncity",
  strapline: "The art of arriving.",
  address: {
    value:
      "Besides HDFC Bank, in front of Sani Mandir, Patrapada, Bhubaneswar, Odisha 751019",
    verified: true,
    source: "existing-site",
    note: "Road designation omitted because the live contact page says NH-5 while the footer and map say NH-16.",
  } satisfies SourcedValue<string>,
  phone: {
    value: "+91 99378 29504",
    verified: true,
    source: "existing-site",
  } satisfies SourcedValue<string>,
  phoneHref: "tel:+919937829504",
  whatsapp: {
    value: "+91 99378 29504",
    verified: false,
    source: "derived",
    note: "The live site exposes a WhatsApp action treatment but no durable wa.me URL was found. Confirm ownership before launch.",
  } satisfies SourcedValue<string>,
  whatsappHref: "https://wa.me/919937829504",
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
    provider: "SwiftBook",
    url: "https://www.swiftbook.io/inst/#home?propertyId=542NTxZzw7UwD5UPzfqsH1n1KziMEpuaE0OTg=&JDRN=Y",
    parameterSupportVerified: false,
  },
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Hotel%20The%20Suncity%20Patrapada%20Bhubaneswar%20751019",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Hotel%20The%20Suncity%20Patrapada%20Bhubaneswar%20Odisha%20751019&t=m&z=15&output=embed&iwloc=near",
  rooms: {
    executive: {
      name: "Double Executive Room",
      legacyUrl: "/booking/suite-room/",
      size: null,
      occupancy: null,
      bed: "Double bed",
      verified: false,
      note: "Room name comes from the live page; size and occupancy are deliberately withheld because legacy values conflict.",
    },
    premium: {
      name: "Double Premium Room",
      legacyUrl: "/booking/double-premium-rooms/",
      size: null,
      occupancy: null,
      verified: false,
    },
    superior: {
      name: "Double Superior Room",
      legacyUrl: "/booking/double-superior-rooms/",
      size: null,
      occupancy: null,
      verified: false,
    },
    nonAc: {
      name: "Non-AC Room",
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
