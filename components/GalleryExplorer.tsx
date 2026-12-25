"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { propertyPhotos } from "@/content/photography";
import { PhotoGallery } from "./PhotoGallery";

const categories = [
  { label: "All photographs", category: null },
  { label: "Rooms", category: "Rooms" },
  { label: "Gatherings", category: "Gatherings" },
  { label: "The hotel", category: "Hotel" },
  { label: "Guests", category: "Guests" },
] as const;

export function GalleryExplorer() {
  const [selected, setSelected] = useState(0);
  const [visible, setVisible] = useState(12);
  const root = useRef<HTMLDivElement>(null);
  const nextFocus = useRef<number | null>(null);
  const category = categories[selected];
  const filtered = propertyPhotos.filter(
    (photo) => !category.category || photo.category === category.category,
  );
  useEffect(() => {
    if (nextFocus.current === null) return;
    root.current
      ?.querySelectorAll<HTMLButtonElement>(".photo-gallery .photo-button")
      [nextFocus.current]?.focus();
    nextFocus.current = null;
  }, [visible]);
  return (
    <div ref={root}>
      <div
        className="gallery-filters"
        role="group"
        aria-label="Filter photographs"
      >
        {categories.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={selected === index}
            onClick={() => {
              setSelected(index);
              setVisible(12);
            }}
          >
            {item.label}
            <span aria-hidden="true">
              {String(
                propertyPhotos.filter(
                  (photo) => !item.category || photo.category === item.category,
                ).length,
              ).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>
      <p className="gallery-collection-count" aria-live="polite">
        {filtered.length} photographs / {category.label}
      </p>
      <PhotoGallery
        key={selected}
        items={filtered}
        visibleCount={visible}
        label={`${category.label} gallery`}
      />
      {visible < filtered.length && (
        <div className="gallery-more">
          <button
            className="button button--dark"
            type="button"
            onClick={() => {
              nextFocus.current = visible;
              setVisible((count) => count + 12);
            }}
          >
            Explore more photographs <ArrowDown aria-hidden="true" />
          </button>
          <p>{Math.min(visible, filtered.length)} of {filtered.length} photographs</p>
        </div>
      )}
    </div>
  );
}
