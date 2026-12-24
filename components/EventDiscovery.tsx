"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { photoById } from "@/content/photography";
import { PhotoButton } from "./PhotoButton";

const occasions = [
  {
    name: "Celebrate",
    title: "Weddings &\ncelebrations",
    description:
      "Plan a ceremony in the marriage mandap, a reception in the banquet hall and rooms for out-of-town guests.",
    photos: [
      "banquet-hall-perspective",
      "banquet-at-the-table",
      "banquet-aisle",
      "banquet-table-florals",
    ],
    links: [
      {
        label: "Marriage mandap",
        href: "/our-services/marriage-mandap-bhubaneswar/",
      },
      {
        label: "Banquet hall",
        href: "/our-services/banquet-hall-bhubaneswar/",
      },
    ],
  },
  {
    name: "Meet",
    title: "Conferences &\nmeetings",
    description:
      "Choose a meeting room for a smaller team or a conference hall for presentations. Tell us how you want the room arranged.",
    photos: [
      "conference",
      "conference-last-row",
      "event-stage",
      "event-foyer",
    ],
    links: [
      {
        label: "Conference hall",
        href: "/our-services/conference-hall-bhubaneswar/",
      },
      { label: "Meeting rooms", href: "/our-services/meeting-rooms/" },
    ],
  },
  {
    name: "Parties",
    title: "Birthdays &\nanniversaries",
    description:
      "Choose a date, tell us how many people are coming and talk to the team about seating, food and timings.",
    photos: [
      "banquet-by-window",
      "banquet-table-florals",
      "banquet-hall-perspective",
      "banquet-dividing-mirror",
    ],
    links: [
      { label: "Party hall", href: "/our-services/party-hall/" },
      { label: "Dining enquiries", href: "/our-services/restaurant/" },
    ],
  },
];
export function EventDiscovery() {
  const [selected, setSelected] = useState(0);
  const occasion = occasions[selected];
  const photos = occasion.photos.map(photoById);
  return (
    <div className="event-discovery" data-selected-occasion={selected}>
      <div
        className="event-discovery__tabs"
        role="group"
        aria-label="Choose your occasion"
      >
        {occasions.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="event-discovery__spread" key={occasion.name}>
        <div className="event-discovery__photo">
          <PhotoButton
            photo={photos[0]}
            items={photos}
            title={`${occasion.name} at The Suncity`}
            sizes="(max-width: 700px) 100vw, 64vw"
          />
        </div>
        <div className="event-discovery__copy">
          <p className="kicker kicker--light">Hotel The Suncity</p>
          <h3>
            {occasion.title.split("\n").map((line, i) => (
              <span key={line}>{i ? <em>{line}</em> : line}</span>
            ))}
          </h3>
          <p>{occasion.description}</p>
          <div className="event-discovery__links">
            {occasion.links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </div>
          <Link
            className="button button--light"
            href={occasion.links[0].href+"#enquire"}
          >
            Plan your occasion
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
