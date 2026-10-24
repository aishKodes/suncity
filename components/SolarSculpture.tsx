"use client";

import { useEffect, useRef } from "react";

/** Decorative CSS geometry. No WebGL, room simulation, or continuous JS loop. */
export function SolarSculpture({ className = "" }: { className?: string }) {
  const sculpture = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        node.dataset.solarVisible = String(
          entry.isIntersecting && !document.hidden,
        );
      },
      { threshold: 0.1 },
    );
    observer.observe(node);
    const visibility = () => {
      node.dataset.solarVisible = String(
        !document.hidden &&
          node.getBoundingClientRect().bottom > 0 &&
          node.getBoundingClientRect().top < window.innerHeight,
      );
    };
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);
  return (
    <div
      ref={host}
      data-solar-visible="false"
      className={`solar ${className}`}
      aria-hidden="true"
      onPointerMove={(event) => {
        if (
          event.pointerType !== "mouse" ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;
        const bounds = event.currentTarget.getBoundingClientRect();
        sculpture.current?.style.setProperty(
          "--solar-x",
          `${((event.clientY - bounds.top) / bounds.height) * -16 + 8}deg`,
        );
        sculpture.current?.style.setProperty(
          "--solar-y",
          `${((event.clientX - bounds.left) / bounds.width) * 20 - 10}deg`,
        );
      }}
      onPointerLeave={() => {
        sculpture.current?.style.removeProperty("--solar-x");
        sculpture.current?.style.removeProperty("--solar-y");
      }}
    >
      <div ref={sculpture} className="solar__object">
        {Array.from({ length: 9 }, (_, i) => (
          <span
            key={i}
            style={{
              width: `${100 - i * 9}%`,
              height: `${100 - i * 9}%`,
              transform: `translate(-50%, -50%) translateZ(${i * 4}px)`,
            }}
          />
        ))}
        <i className="solar__axis" />
      </div>
      <span className="solar__shadow" />
    </div>
  );
}
