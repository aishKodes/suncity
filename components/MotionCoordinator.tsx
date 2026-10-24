"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "./useMotionPreference";

/** Enhances selected editorial images; content remains visible without JavaScript. */
export function MotionCoordinator() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-image-reveal]");
    if (reduced) {
      nodes.forEach((node) => delete node.dataset.revealPending);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            delete (entry.target as HTMLElement).dataset.revealPending;
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    nodes.forEach((node) => {
      if (node.getBoundingClientRect().top > window.innerHeight * 0.9)
        node.dataset.revealPending = "true";
      observer.observe(node);
    });
    return () => {
      observer.disconnect();
      nodes.forEach((node) => delete node.dataset.revealPending);
    };
  }, [pathname, reduced]);
  return null;
}
