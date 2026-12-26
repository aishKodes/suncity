"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { hotelFacts, whatsappLink } from "@/content/hotel-facts";

export function useEnquiryDelivery() {
  const [online, setOnline] = useState(false);
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(
    null,
  );
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/enquiries/", { cache: "no-store", signal: controller.signal })
      .then(
        async (response) =>
          response.ok && (await response.json()).online === true,
      )
      .then(setOnline)
      .catch(() => {
        /* Direct contact is always available. */
      });
    return () => controller.abort();
  }, []);
  function prepare(subject: string, body: string) {
    setDraft({ subject, body });
  }
  function clear() {
    setDraft(null);
  }
  const manager = draft?.subject === "Guest feedback";
  const choices = draft && (
    <div className="draft-options">
      <p role="status">
        Your message is ready. Choose how to send it, then confirm in your app.
      </p>
      <div className="action-pair">
        <a
          className="text-link"
          href={
            "mailto:" +
            hotelFacts.emails[manager ? 1 : 0].value +
            "?subject=" +
            encodeURIComponent(draft.subject) +
            "&body=" +
            encodeURIComponent(draft.body)
          }
        >
          {manager ? "Email the Group General Manager" : "Open email"}{" "}
          <ArrowUpRight aria-hidden="true" />
        </a>
        {!manager && (
          <a
            className="text-link"
            href={whatsappLink(draft.subject + "\n" + draft.body)}
            target="_blank"
            rel="noreferrer"
          >
            Open WhatsApp <ArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
  return { online, prepare, clear, choices };
}
