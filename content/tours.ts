import type credits from "./destination-credits.json";

type Photo = keyof typeof credits;
export const destinations: Record<Photo, string> = {
  mukteswar: "Stone towers and courtyard at Mukteswar Temple in Bhubaneswar",
  puri: "The entrance to Shree Jagannath Temple in Puri",
  konark: "Carved stone walls and steps at Konark Sun Temple",
  chilika: "Fishing boats on Chilika Lake",
  wheel: "A carved stone chariot wheel at Konark Sun Temple",
  chandrabhaga: "Evening light on Chandrabhaga Beach",
  dhauli: "The white dome of Dhauli Shanti Stupa",
  nandankanan: "A white tiger in the water at Nandankanan Zoological Park",
  rajarani: "The sandstone towers of Rajarani Temple in Bhubaneswar",
  "puri-beach": "Waves breaking on the sand at Puri Beach",
  udayagiri: "A view across the Udayagiri caves from Khandagiri hill",
};

export const collections = [
  {
    id: "day-trips",
    title: "Day trips",
    note: "Choose a single destination and return to Bhubaneswar.",
  },
  {
    id: "circuits",
    title: "Odisha circuits",
    note: "Combine the coast, the lagoon and the temple towns.",
  },
  {
    id: "tailored",
    title: "At your pace",
    note: "Plan around your family, your interests or a short stay.",
  },
] as const;

export type Tour = {
  id: string;
  group: (typeof collections)[number]["id"];
  name: string;
  short: string;
  photo: Photo;
  detailPhoto: Photo;
  duration: string;
  options: string[];
  hours: string;
  distance: string;
  travel: string;
  summary: string;
  itinerary: [string, string][];
  transport: string;
  extra: string;
};
export const tours: Tour[] = [
  {
    id: "bhubaneswar",
    group: "day-trips",
    name: "Bhubaneswar Local Sightseeing",
    short: "Bhubaneswar",
    photo: "mukteswar",
    detailPhoto: "udayagiri",
    duration: "Half or full day",
    options: ["Half day", "Full day"],
    hours: "8 am–1 pm or 8 am–5 pm",
    distance: "Within 15 km of the city centre",
    travel: "15–45 min between areas",
    summary:
      "Walk through Old Town in the morning light. For a longer outing, pair its carved temple gateways with rock-cut caves or the white dome at Dhauli.",
    itinerary: [
      [
        "Lingaraj Temple & Bindu Sagar",
        "Start at the temple precinct and walk by the tank for views of the Old Town skyline. Temple entry is restricted.",
      ],
      [
        "Mukteswar & Parashurameswar temples",
        "Compare the sculpted arch at Mukteswar with the carved panels of neighbouring Parashurameswar Temple.",
      ],
      [
        "Rajarani Temple",
        "End the morning among sandstone towers and gardens. This is a good turnaround point for a half day.",
      ],
      [
        "Khandagiri & Udayagiri Caves",
        "For the afternoon, choose the hillside Jain caves and their carved doorways. Allow time for uneven steps.",
      ],
      [
        "Dhauli Shanti Stupa",
        "Alternatively, drive south for views over the Daya River plain. For a wildlife day, choose our separate Nandankanan route.",
      ],
    ],
    transport:
      "Request an Old Town drop-off and choose a return after lunch or a second leg to the caves or Dhauli.",
    extra: "Monument tickets, parking and a local guide",
  },
  {
    id: "puri",
    group: "day-trips",
    name: "Puri Jagannath Temple Tour",
    short: "Puri",
    photo: "puri",
    detailPhoto: "puri-beach",
    duration: "Full day",
    options: ["Full day"],
    hours: "6 am–7 pm",
    distance: "About 60 km to Puri",
    travel: "1½–2 hours each way",
    summary:
      "Follow the Grand Road between two pilgrimage landmarks, then leave the afternoon for a walk along the Bay of Bengal.",
    itinerary: [
      [
        "Shree Jagannath Temple",
        "Begin early at the temple precinct. Allow for rituals, queues and entry restrictions. The surrounding streets can be explored on foot.",
      ],
      [
        "Gundicha Temple",
        "Follow the route of the Rath Yatra chariots to the other end of the Grand Road. Access varies with the festival calendar.",
      ],
      [
        "Puri Beach",
        "Take a late lunch and walk along the promenade as the afternoon cools.",
      ],
      [
        "Raghurajpur",
        "If the return schedule allows, visit the craft village to see Pattachitra painting and palm-leaf work.",
      ],
    ],
    transport:
      "Ask about the nearest permitted drop-off to Grand Road and agree on a meeting point for the return.",
    extra: "Local transfers, guide fees and craft purchases",
  },
  {
    id: "konark",
    group: "day-trips",
    name: "Konark Sun Temple Tour",
    short: "Konark & the coast",
    photo: "konark",
    detailPhoto: "wheel",
    duration: "Full day",
    options: ["Full day"],
    hours: "7 am–6 pm",
    distance: "About 65 km to Konark",
    travel: "1½–2 hours each way",
    summary:
      "Look for the intricate spokes of the Sun Temple’s stone wheels before following the coastal road to the beach and river mouth.",
    itinerary: [
      [
        "Konark Sun Temple",
        "Walk around the stone chariot, taking time to look at the carved horses, wheels and musicians.",
      ],
      [
        "Chandrabhaga Beach",
        "Break for lunch and a stroll along the broad shoreline near Konark.",
      ],
      [
        "Ramachandi Temple",
        "Continue along Marine Drive to the temple near the Kushabhadra river mouth. Leave time for the return before evening.",
      ],
    ],
    transport:
      "Request a return vehicle with a coastal detour and ask about a guide for the temple complex.",
    extra: "Temple complex tickets, parking and guide fees",
  },
  {
    id: "nandankanan",
    group: "day-trips",
    name: "Nandankanan Family Tour",
    short: "Nandankanan",
    photo: "nandankanan",
    detailPhoto: "nandankanan",
    duration: "Half or full day",
    options: ["Half day", "Full day"],
    hours: "8 am–1 pm or 8 am–4 pm",
    distance: "About 15 km to the park",
    travel: "35–60 min each way",
    summary:
      "Spend a morning on wooded paths around Kanjia Lake. Add the State Botanical Garden for a gentler afternoon with the family.",
    itinerary: [
      [
        "Nandankanan Zoological Park",
        "Arrive early and choose a manageable walking loop. Ask at the entrance which animal habitats and exhibits are open.",
      ],
      [
        "Kanjia Lake",
        "Pause for a view of the lake and a rest before lunch. A shorter visit can finish here.",
      ],
      [
        "State Botanical Garden",
        "Continue to the garden for shaded walks and plant collections. The zoo and garden are usually closed on Mondays. Check holiday notices before travelling.",
      ],
    ],
    transport:
      "Share the ages of younger travellers and any mobility needs so the team can suggest suitable drop-offs and rest breaks.",
    extra: "Zoo and garden admission, safaris and internal rides",
  },
  {
    id: "chilika",
    group: "day-trips",
    name: "Chilika Lake Tour",
    short: "Chilika Lake",
    photo: "chilika",
    detailPhoto: "chilika",
    duration: "Full day",
    options: ["Full day"],
    hours: "6 am–7 pm",
    distance: "About 110 km to Satapada",
    travel: "2½–3½ hours each way",
    summary:
      "Head to Satapada on the eastern edge of the lagoon for open water, fishing boats and a chance to see Irrawaddy dolphins.",
    itinerary: [
      [
        "Satapada waterfront",
        "Leave Bhubaneswar early via Puri. Check conditions and permitted routes at the jetty before arranging any boat trip.",
      ],
      [
        "Chilika Lake",
        "Ask about a locally authorised boat outing. Dolphin sightseeing depends on availability, weather and local regulations. Sightings are never guaranteed.",
      ],
      [
        "Lagoon shore",
        "Keep time for lunch and a walk by the fishing boats. If boats are unavailable, enjoy the waterfront before the drive back.",
      ],
    ],
    transport:
      "Ask for road transport to Satapada and a separate estimate for an authorised boat operator.",
    extra: "Boat hire, local permits and jetty charges",
  },
  {
    id: "golden-triangle",
    group: "circuits",
    name: "Bhubaneswar, Puri & Konark",
    short: "The Golden Triangle",
    photo: "wheel",
    detailPhoto: "puri",
    duration: "2 or 3 days",
    options: ["2 days", "3 days"],
    hours: "7 am–6 pm each day",
    distance: "Puri 60 km · Konark 65 km",
    travel: "1½–2 hours to either town",
    summary:
      "Trace the change from intimate Old Town shrines to the processional streets of Puri and the monumental stone chariot at Konark.",
    itinerary: [
      [
        "Day one · Bhubaneswar",
        "Visit Mukteswar and Rajarani temples, then choose the caves or an unhurried walk by Bindu Sagar.",
      ],
      [
        "Day two · Puri",
        "Begin at Shree Jagannath Temple and walk a stretch of Grand Road before heading to the sea.",
      ],
      [
        "Konark · Afternoon or day three",
        "Follow Marine Drive to the Sun Temple. Add a third day for a slower visit and more time at Chandrabhaga.",
      ],
    ],
    transport:
      "Compare daily returns to Bhubaneswar with an overnight stop in Puri. Ask for accommodation and transport to be quoted separately.",
    extra: "Overnight stays, monument tickets and local transfers",
  },
  {
    id: "dhauli-puri",
    group: "circuits",
    name: "Bhubaneswar, Dhauli & Puri",
    short: "Dhauli to Puri",
    photo: "dhauli",
    detailPhoto: "puri-beach",
    duration: "Full day",
    options: ["Full day"],
    hours: "7 am–7 pm",
    distance: "About 60 km to Puri via Dhauli, plus detours",
    travel: "Around 2 hours outbound, plus stops",
    summary:
      "Start on the hill above the Daya River, stop among the appliqué shops of Pipili and end the day on the Puri seafront.",
    itinerary: [
      [
        "Dhauli Shanti Stupa",
        "Leave the city after breakfast to visit the peace pagoda and look out over the plain.",
      ],
      [
        "Pipili",
        "Pause to see how fabric panels and canopies take shape in the town’s appliqué workshops.",
      ],
      [
        "Puri",
        "Choose the Jagannath Temple precinct or a walk on Puri Beach depending on the time available.",
      ],
    ],
    transport:
      "Ask for a driver to allow for stops on the southern route and a confirmed pickup point in Puri.",
    extra: "Parking, personal purchases and local transfers",
  },
  {
    id: "chilika-puri",
    group: "circuits",
    name: "Bhubaneswar, Chilika & Puri",
    short: "Lagoon & sea",
    photo: "puri-beach",
    detailPhoto: "chilika",
    duration: "2 days",
    options: ["2 days"],
    hours: "6 am–6 pm each day",
    distance: "Satapada 110 km · Puri 60 km",
    travel: "2½–3½ hours to Satapada",
    summary:
      "Give the lagoon a full morning and Puri a day of its own. A two-day plan leaves room for changes in weather and temple timings.",
    itinerary: [
      [
        "Day one · Satapada",
        "Drive to the lagoon and enquire at the jetty about permitted boat routes. Wildlife sightings are subject to conditions and local rules.",
      ],
      [
        "Day one · Puri coast",
        "Return towards Puri for a late lunch and a quiet stretch of beach. Discuss overnight arrangements before departure.",
      ],
      [
        "Day two · Puri",
        "Visit Grand Road and the Jagannath Temple precinct, with a possible craft stop at Raghurajpur on the way back.",
      ],
    ],
    transport:
      "Request separate prices for a two-day vehicle, overnight arrangements and an optional boat ride.",
    extra: "Boat trips, permits, rooms and driver overnight charges",
  },
  {
    id: "heritage",
    group: "tailored",
    name: "Odisha Temple & Heritage Tour",
    short: "Temple & heritage",
    photo: "rajarani",
    detailPhoto: "mukteswar",
    duration: "1 or 2 days",
    options: ["Full day", "2 days"],
    hours: "8 am–5 pm each day",
    distance: "Local visits within 15 km · Konark 65 km",
    travel: "15–45 min locally · 1½–2 hours to Konark",
    summary:
      "Follow Odisha’s stone carvers from the early temples of Old Town to the elaborate towers at Rajarani and the wheels at Konark.",
    itinerary: [
      [
        "Old Town",
        "Compare the sculpted walls of Parashurameswar Temple with the delicate gateway at Mukteswar.",
      ],
      [
        "Rajarani & Udayagiri",
        "Spend the afternoon among carved sandstone figures and the rock-cut chambers of Udayagiri.",
      ],
      [
        "Optional second day · Konark",
        "Leave early for the Sun Temple. Ask about a heritage guide if you would like to study its reliefs in detail.",
      ],
    ],
    transport:
      "Request a local circuit with short walks and a separate return drive to Konark if adding a second day.",
    extra: "Monument admission, specialist guides and camera fees",
  },
  {
    id: "family",
    group: "tailored",
    name: "Odisha Family Holiday",
    short: "Odisha with family",
    photo: "chandrabhaga",
    detailPhoto: "nandankanan",
    duration: "2 or 3 days",
    options: ["2 days", "3 days"],
    hours: "8 am–5 pm, with breaks",
    distance: "Nandankanan 15 km · Puri 60 km",
    travel: "35–60 min to the zoo · 1½–2 hours to Puri",
    summary:
      "Pair an easy morning at the zoo with a day at the coast. Leave space between outings for lunch, naps and time together at the hotel.",
    itinerary: [
      [
        "Day one · Nandankanan",
        "Choose a short zoo circuit and a break by Kanjia Lake. Check the Monday closure before choosing dates.",
      ],
      [
        "Day two · Puri Beach",
        "Plan a seaside walk, lunch and an early return. Add a craft stop at Pipili if everyone has energy.",
      ],
      [
        "Optional third day · Konark",
        "Spend the morning at the Sun Temple, then pause at Chandrabhaga Beach before returning to Bhubaneswar.",
      ],
    ],
    transport:
      "Include children’s ages, luggage and preferred travel times. Ask about seating requirements and suitable family rooms.",
    extra: "Accommodation, admission tickets, rides and any special seating",
  },
  {
    id: "custom",
    group: "tailored",
    name: "Customised Odisha Sightseeing",
    short: "Your own Odisha",
    photo: "udayagiri",
    detailPhoto: "rajarani",
    duration: "Half day or longer",
    options: ["Half day", "Full day", "Custom duration"],
    hours: "Choose a start and return time",
    distance: "Examples from 5 km locally to 110 km at Satapada",
    travel: "15 min to 3½ hours depending on route",
    summary:
      "Start with the time you have. Build a short temple walk, a day with local craftspeople or a longer visit to the lagoon.",
    itinerary: [
      [
        "A morning in the city",
        "Pair a walk through Bhubaneswar’s temple district with a visit to the Odisha State Museum.",
      ],
      [
        "A day of local crafts",
        "Combine Pipili’s colourful appliqué workshops with the painters of Raghurajpur.",
      ],
      [
        "Chilika Lake",
        "Set aside a longer outing for Satapada. Boat trips depend on local restrictions and weather.",
      ],
    ],
    transport:
      "Tell Reservations where you need to be collected, how far you want to walk and when you need to be back.",
    extra: "Vehicle hire, admission, activities and any overnight stays",
  },
];
export function tourPath(id: string) {
  return "/sightseeing-tours/" + id + "/";
}
