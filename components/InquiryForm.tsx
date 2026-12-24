"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useEnquiryDelivery } from "./EnquiryDelivery";
import { hotelFacts } from "@/content/hotel-facts";

export function InquiryForm() {
  const startedAt = useRef<number | null>(null);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const delivery = useEnquiryDelivery();

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setMessage("");
    delivery.clear();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "contact_submit", subject: values.subject });
    const body = `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\n\n${values.message}`;
    if (!delivery.online) {
      setSending(false);
      delivery.prepare(String(values.subject), body);
      return;
    }
    try {
      const response = await fetch("/api/enquiries/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: "contact",
          name: values.name,
          phone: values.phone,
          email: values.email,
          eventType: `General enquiry: ${values.subject}`,
          expectedGuests: 1,
          preferredDate: new Date().toISOString().slice(0, 10),
          message: values.message,
          companyWebsite: values.companyWebsite,
          startedAt: startedAt.current ?? 0,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message);
      form.reset();
      setMessage("Thank you. The hotel team will be in touch shortly.");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Please call or email the hotel instead.",
      );
      delivery.prepare(String(values.subject), body);
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="inquiry-form" onSubmit={submit} onInput={delivery.clear}>
      <input
        className="honeypot"
        name="companyWebsite"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="form-row">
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
            required
            minLength={7}
            maxLength={24}
            type="tel"
            autoComplete="tel"
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" />
        </label>
        <label>
          <span>Enquiry about *</span>
          <select name="subject" required defaultValue="">
            <option value="" disabled>
              Select
            </option>
            <option>Room booking</option>
            <option>Wedding or event</option>
            <option>Restaurant</option>
            <option>Sightseeing &amp; tours</option>
            <option>Business stays</option>
            <option>Guest feedback</option>
            <option>General information</option>
          </select>
        </label>
      </div>
      <label>
        <span>Message *</span>
        <textarea name="message" rows={5} required maxLength={2000} />
      </label>
      <button className="button button--dark" disabled={sending}>
        {sending
          ? "Sending…"
          : delivery.online
            ? "Send enquiry"
            : "Prepare enquiry"}
        <ArrowUpRight aria-hidden="true" />
      </button>
      {message && (
        <p className="form-status" role="status">
          {message}{" "}
          <a href={hotelFacts.phoneHref}>Call {hotelFacts.phone.value}</a>
        </p>
      )}
      {delivery.choices}
    </form>
  );
}
