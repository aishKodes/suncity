"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function AnalyticsEvents() {
  useEffect(() => {
    const pageEvent = document.querySelector<HTMLElement>("[data-page-event]");
    if (pageEvent?.dataset.pageEvent) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: pageEvent.dataset.pageEvent,
        label: pageEvent.dataset.pageLabel,
      });
    }
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const action = target?.closest<HTMLElement>("[data-track]");
      if (!action) return;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: action.dataset.track,
        label: action.dataset.trackLabel,
      });
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
