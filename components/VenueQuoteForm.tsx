"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { hotelFacts } from "@/content/hotel-facts";

type FormState = "idle" | "sending" | "success" | "error";

export function VenueQuoteForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");
  const startedAt = useRef<number | null>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState("sending");
    setMessage("");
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
      if (!response.ok) throw new Error(result.message || "We could not send your enquiry.");
      form.reset();
      setState("success");
      setMessage("Thank you. The events team will get back to you shortly.");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "We could not send your enquiry. Please call or WhatsApp us instead.");
    }
  };

  return (
    <form className="quote-form" onSubmit={submit}>
      <input className="honeypot" name="companyWebsite" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="quote-form__row">
        <label><span>Name *</span><input name="name" required autoComplete="name" /></label>
        <label><span>Phone *</span><input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
      </div>
      <div className="quote-form__row">
        <label><span>Email <small>optional</small></span><input name="email" type="email" autoComplete="email" /></label>
        <label>
          <span>Event type *</span>
          <select name="eventType" required defaultValue="">
            <option value="" disabled>Select your event</option>
            <option>Wedding</option>
            <option>Reception</option>
            <option>Engagement</option>
            <option>Birthday</option>
            <option>Corporate event</option>
            <option>Other celebration</option>
          </select>
        </label>
      </div>
      <div className="quote-form__row">
        <label><span>Expected guests *</span><input name="expectedGuests" type="number" min="1" required inputMode="numeric" /></label>
        <label><span>Preferred date *</span><input name="preferredDate" type="date" required /></label>
      </div>
      <label><span>Tell us what you are planning <small>optional</small></span><textarea name="message" rows={4} /></label>
      <button className="button button--dark quote-form__submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending enquiry…" : "Request venue quote"}<ArrowUpRight aria-hidden="true" />
      </button>
      {message && <p className={`form-message form-message--${state}`} role="status">{message}</p>}
      <p className="quote-form__fallback">Prefer to speak now? <a href={hotelFacts.phoneHref}>Call {hotelFacts.phone.value}</a> or <a href={hotelFacts.whatsappHref} target="_blank" rel="noreferrer">message on WhatsApp</a>.</p>
    </form>
  );
}
