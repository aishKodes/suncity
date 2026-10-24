"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { hotelFacts } from "@/content/hotel-facts";

type FormState = "idle" | "sending" | "success" | "error";

export function VenueQuoteForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef<number | null>(null);
  const [emailFallback, setEmailFallback] = useState("");
  const [minDate] = useState(() =>
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date()),
  );

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState("sending");
    setMessage("");
    setEmailFallback("");
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "venue_enquiry_submit" });
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch("/api/enquiries/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...payload, startedAt: startedAt.current ?? 0 }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result.message || "We could not send your enquiry.");
      form.reset();
      setState("success");
      setMessage("Thank you. The events team will get back to you shortly.");
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not send your enquiry. Please call or email us instead.",
      );
      const body = `Name: ${payload.name}\nPhone: ${payload.phone}\nEmail: ${payload.email}\nEvent: ${payload.eventType}\nGuests: ${payload.expectedGuests}\nDate: ${payload.preferredDate}\n\n${payload.message}`;
      setEmailFallback(
        `mailto:${hotelFacts.emails[0].value}?subject=${encodeURIComponent(`${payload.eventType} enquiry — ${payload.preferredDate}`)}&body=${encodeURIComponent(body)}`,
      );
    }
  };

  return (
    <form className="quote-form" onSubmit={submit}>
      <input
        className="honeypot"
        name="companyWebsite"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="quote-form__row">
        <label>
          <span>Name *</span>
          <input
            name="name"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
          />
        </label>
        <label>
          <span>Phone *</span>
          <input
            name="phone"
            type="tel"
            required
            minLength={7}
            maxLength={24}
            autoComplete="tel"
            inputMode="tel"
          />
        </label>
      </div>
      <div className="quote-form__row">
        <label>
          <span>
            Email <small>optional</small>
          </span>
          <input name="email" type="email" autoComplete="email" />
        </label>
        <label>
          <span>Event type *</span>
          <select name="eventType" required defaultValue="">
            <option value="" disabled>
              Select your event
            </option>
            <option>Wedding</option>
            <option>Reception</option>
            <option>Engagement</option>
            <option>Birthday</option>
            <option>Corporate event</option>
            <option>Conference</option>
            <option>Meeting</option>
            <option>Other celebration</option>
          </select>
        </label>
      </div>
      <div className="quote-form__row">
        <label>
          <span>Expected guests *</span>
          <input
            name="expectedGuests"
            type="number"
            min="1"
            max="10000"
            required
            inputMode="numeric"
          />
        </label>
        <label>
          <span>Preferred date *</span>
          <input name="preferredDate" type="date" min={minDate} required />
        </label>
      </div>
      <label>
        <span>
          Tell us what you are planning <small>optional</small>
        </span>
        <textarea name="message" rows={4} maxLength={2000} />
      </label>
      <button
        className="button button--dark quote-form__submit"
        disabled={state === "sending"}
      >
        {state === "sending" ? "Sending enquiry…" : "Request venue quote"}
        <ArrowUpRight aria-hidden="true" />
      </button>
      {message && (
        <p className={`form-message form-message--${state}`} role="status">
          {message}
        </p>
      )}
      {emailFallback && (
        <a className="text-link" href={emailFallback}>
          Open this enquiry in your email app{" "}
          <ArrowUpRight aria-hidden="true" />
        </a>
      )}
      <p className="quote-form__fallback">
        Prefer to speak now?{" "}
        <a href={hotelFacts.phoneHref}>Call {hotelFacts.phone.value}</a> or{" "}
        <a href={`mailto:${hotelFacts.emails[0].value}`}>email the hotel</a>.
      </p>
    </form>
  );
}
