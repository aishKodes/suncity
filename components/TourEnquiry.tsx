"use client";
import { useHotelDate } from "./useHotelDate";
import { useState } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { hotelFacts, whatsappLink } from "@/content/hotel-facts";

export function TourEnquiry({
  name,
  options,
}: {
  name: string;
  options: readonly string[];
}) {
  const today = useHotelDate();
  const [duration, setDuration] = useState(options[0]);
  const [people, setPeople] = useState("2");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const request = [
    "Hello Hotel The Suncity, please quote for the " + name + ".",
    "Duration: " + duration,
    "Travellers: " + people,
    "Date: " + (date || "Flexible"),
    notes.trim(),
    "Please include transport, pickup and any additional charges.",
  ]
    .filter(Boolean)
    .join("\n");
  return (
    <details className="tour-request">
      <summary>
        Enquire now <span aria-hidden="true">+</span>
      </summary>
      <div className="tour-options">
        <label>
          Duration
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          >
            {options.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label>
          Travellers
          <select value={people} onChange={(e) => setPeople(e.target.value)}>
            {Array.from({ length: 10 }, (_, i) => (
              <option key={i}>{i + 1}</option>
            ))}
            <option>11+</option>
          </select>
        </label>
        <label>
          Preferred date
          <input
            type="date"
            value={date}
            min={today}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label>
          Route or pickup preferences
          <textarea
            maxLength={400}
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>
      </div>
      <p>
        Send your enquiry by WhatsApp or email for a price and confirmed
        itinerary.
      </p>
      {date && date < today ? (
        <p role="alert">Please select today or a future date.</p>
      ) : (
        <div className="action-pair">
          <a
            href={whatsappLink(request)}
            target="_blank"
            rel="noreferrer"
            className="button button--dark"
          >
            <MessageCircle aria-hidden="true" />
            WhatsApp
          </a>
          <a
            className="text-link"
            href={
              "mailto:" +
              hotelFacts.emails[0].value +
              "?subject=" +
              encodeURIComponent(name) +
              "&body=" +
              encodeURIComponent(request)
            }
          >
            <Mail aria-hidden="true" />
            Email
          </a>
          <a className="text-link" href={hotelFacts.phoneHref}>
            <Phone aria-hidden="true" />
            Call
          </a>
        </div>
      )}
    </details>
  );
}
