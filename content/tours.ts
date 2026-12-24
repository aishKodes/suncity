export const tours = [
  {
    id: "bhubaneswar",
    name: "Bhubaneswar Local Sightseeing",
    short: "Bhubaneswar",
    photo: "mukteswar",
    alt: "The carved towers of Mukteswar Temple in Bhubaneswar",
    duration: "Half day or full day",
    options: ["Half day", "Full day"],
    summary:
      "Spend a morning in the Old Town, where carved stone arches stand beside working temples. Add a second stop beyond the city centre for a full day out.",
    itinerary: [
      [
        "Lingaraj Temple",
        "Begin in the lanes of the Old Town and see the temple tower above the surrounding shrines. Entry restrictions apply.",
      ],
      [
        "Mukteswar Temple",
        "Pause beneath the sculpted gateway and look closely at the figures carved into its arch.",
      ],
      [
        "Udayagiri & Khandagiri Caves",
        "Choose a walk among the rock-cut Jain caves and hillside viewpoints.",
      ],
      [
        "Dhauli Shanti Stupa",
        "Head south for the white peace pagoda overlooking the Daya River plain.",
      ],
      [
        "Nandankanan Zoological Park",
        "For a longer wildlife visit, choose the zoological park instead of the southern loop.",
      ],
    ],
    transport:
      "Ask for a car from the hotel. Choose two nearby stops for a half day, or add the caves and either Dhauli or Nandankanan for a full day.",
  },
  {
    id: "puri",
    name: "Puri One-Day Tour",
    short: "Puri",
    photo: "puri",
    alt: "Visitors at the entrance to Shree Jagannath Temple in Puri",
    duration: "Full day",
    options: ["Full day"],
    summary:
      "Follow the Grand Road through Puri, visit its pilgrimage landmarks and finish with a walk along the Bay of Bengal.",
    itinerary: [
      [
        "Shree Jagannath Temple",
        "Start early at the temple precinct. Allow time for crowds, rituals and current entry rules.",
      ],
      [
        "Gundicha Temple",
        "Follow the route of the Rath Yatra chariots to the other end of the Grand Road. Access varies with the festival calendar.",
      ],
      [
        "Puri Beach",
        "Leave the afternoon free for a seaside stroll and the sound of the surf.",
      ],
      [
        "Raghurajpur",
        "If time allows, stop at the heritage craft village to see Pattachitra painting and palm-leaf work.",
      ],
    ],
    transport:
      "Request a return car from Patrapada. The team can plan local drop-off points and walking distances around the temple district.",
  },
  {
    id: "konark",
    name: "Konark & Coastal Odisha Tour",
    short: "Konark & the coast",
    photo: "konark",
    alt: "Stone carvings and steps at Konark Sun Temple",
    duration: "Full day",
    options: ["Full day"],
    summary:
      "See the stone chariot of the Sun Temple, then follow the coast past broad beaches and stands of casuarina.",
    itinerary: [
      [
        "Konark Sun Temple",
        "Take a morning walk around the carved wheels and horses of the temple complex.",
      ],
      [
        "Chandrabhaga Beach",
        "Continue to the shore for a break on the sand and views across the Bay of Bengal.",
      ],
      [
        "Ramachandi & Marine Drive",
        "Follow the coastal road towards the river mouth at Ramachandi, with photo stops along the way.",
      ],
    ],
    transport:
      "Ask for a round trip by road from the hotel, with stops at Konark and the coast. A local guide can be requested separately.",
  },
  {
    id: "custom",
    name: "Customised Odisha Tour Packages",
    short: "Your own Odisha",
    photo: "chilika",
    alt: "A fishing boat on the calm water of Chilika Lake",
    duration: "Half day, full day or longer",
    options: ["Half day", "Full day", "Custom duration"],
    summary:
      "Build a route around the things you enjoy, from a short craft trail to a day on the lagoon. Tell us your pace and where you would like to stop.",
    itinerary: [
      [
        "A morning in the city",
        "Pair a walk through Bhubaneswar’s temple district with the Odisha State Museum.",
      ],
      [
        "A day of local crafts",
        "Combine Pipili’s colourful appliqué workshops with the painters of Raghurajpur.",
      ],
      [
        "Chilika Lake",
        "Set aside a longer outing for the fishing boats and lagoon scenery around Satapada. Ask about seasonal boat trips.",
      ],
    ],
    transport:
      "Share your pickup point, group size and preferred return time. Request a suitable vehicle and an itemised quote for your chosen route.",
  },
] as const;
