"use client";

import { useSyncExternalStore } from "react";

export function todayAtHotel() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function subscribe(refresh: () => void) {
  const timer = window.setInterval(refresh, 60_000);
  window.addEventListener("focus", refresh);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", refresh);
  };
}

// Pre-rendered pages must not freeze the earliest booking date at build time.
export function useHotelDate() {
  return useSyncExternalStore(subscribe, todayAtHotel, () => "");
}
