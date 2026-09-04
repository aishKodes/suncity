"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { hotelFacts } from "@/content/hotel-facts";

export function InquiryForm() {
  const startedAt = useRef<number | null>(null);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setMessage("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "contact_submit", subject: values.subject });
    try {
      const response = await fetch("/api/enquiries/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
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
      setMessage(error instanceof Error ? error.message : "Please call or WhatsApp the hotel instead.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <input className="honeypot" name="companyWebsite" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="form-row">
        <label><span>Name *</span><input name="name" required autoComplete="name" /></label>
        <label><span>Phone *</span><input name="phone" required type="tel" autoComplete="tel" /></label>
      </div>
      <div className="form-row">
        <label><span>Email</span><input name="email" type="email" autoComplete="email" /></label>
        <label><span>Enquiry about *</span><select name="subject" required defaultValue=""><option value="" disabled>Select</option><option>Room booking</option><option>Wedding or event</option><option>Restaurant</option><option>General information</option></select></label>
      </div>
      <label><span>Message *</span><textarea name="message" rows={5} required /></label>
      <button className="button button--dark" disabled={sending}>{sending ? "Sending…" : "Send enquiry"}<ArrowUpRight aria-hidden="true" /></button>
      {message && <p className="form-status" role="status">{message} <a href={hotelFacts.phoneHref}>Call {hotelFacts.phone.value}</a></p>}
    </form>
  );
}
