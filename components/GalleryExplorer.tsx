"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Category = "All" | "Rooms" | "Celebrations" | "Meetings" | "Dining" | "Hotel";
type GalleryItem = { src: string; alt: string; category: Exclude<Category, "All">; factual: boolean };

const categories: Category[] = ["All", "Rooms", "Celebrations", "Meetings", "Dining", "Hotel"];
const items: GalleryItem[] = [
  { src: "/images/latest/arrival-reception.webp", alt: "Reception welcome", category: "Hotel", factual: false },
  { src: "/images/enhanced/rooms/double-executive-main.webp", alt: "Double Executive Room", category: "Rooms", factual: true },
  { src: "/images/latest/banquet-grand.webp", alt: "Grand banquet setting", category: "Celebrations", factual: false },
  { src: "/images/latest/conference-lifestyle.webp", alt: "Conference gathering", category: "Meetings", factual: false },
  { src: "/images/originals/banquet/banquet-seating.jpg", alt: "Banquet hall seating", category: "Celebrations", factual: true },
  { src: "/images/latest/11-family-dining.webp", alt: "Dining together", category: "Dining", factual: false },
  { src: "/images/latest/buddha-stairwell.webp", alt: "Interior art and staircase", category: "Hotel", factual: false },
  { src: "/images/latest/13-corridor.webp", alt: "Hotel corridor", category: "Hotel", factual: false },
  { src: "/images/originals/bathrooms/double-executive-bathroom.jpg", alt: "Private room bathroom", category: "Rooms", factual: true },
  { src: "/images/originals/banquet/conference-hall.jpg", alt: "Conference hall", category: "Meetings", factual: true },
  { src: "/images/latest/12-food-detail.webp", alt: "Dining detail", category: "Dining", factual: false },
  { src: "/images/latest/08-wedding-couple.webp", alt: "Wedding celebration", category: "Celebrations", factual: false },
];

export function GalleryExplorer() {
  const [category, setCategory] = useState<Category>("All");
  const [selected, setSelected] = useState<number | null>(null);
  const filtered = useMemo(() => category === "All" ? items : items.filter((item) => item.category === category), [category]);

  useEffect(() => {
    if (selected === null) return;
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowLeft") setSelected((value) => value === null ? null : (value - 1 + filtered.length) % filtered.length);
      if (event.key === "ArrowRight") setSelected((value) => value === null ? null : (value + 1) % filtered.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", keydown);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", keydown); };
  }, [selected, filtered.length]);

  return <>
    <div className="gallery-filters" aria-label="Filter gallery">{categories.map((item) => <button key={item} type="button" className={category === item ? "is-active" : ""} onClick={() => { setCategory(item); setSelected(null); }}>{item}</button>)}</div>
    <div className="gallery-page__grid">{filtered.map((item, index) => <figure key={item.src} className="gallery-page__item"><button type="button" onClick={() => setSelected(index)} aria-label={`Open ${item.alt}`}><Image src={item.src} alt={item.alt} fill sizes="(max-width: 760px) 100vw, 50vw" /></button><figcaption><span>{item.alt}</span><small>{item.factual ? "Current hotel photograph" : "Styled campaign image"}</small></figcaption></figure>)}</div>
    {selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label={filtered[selected].alt}>
      <button className="lightbox__close" type="button" onClick={() => setSelected(null)} aria-label="Close gallery"><X aria-hidden="true"/></button>
      <button className="lightbox__nav lightbox__nav--prev" type="button" onClick={() => setSelected((selected - 1 + filtered.length) % filtered.length)} aria-label="Previous image"><ChevronLeft aria-hidden="true"/></button>
      <figure><Image src={filtered[selected].src} alt={filtered[selected].alt} fill sizes="100vw" priority /><figcaption>{filtered[selected].alt}<small>{filtered[selected].factual ? "Current hotel photograph" : "Styled campaign image"}</small></figcaption></figure>
      <button className="lightbox__nav lightbox__nav--next" type="button" onClick={() => setSelected((selected + 1) % filtered.length)} aria-label="Next image"><ChevronRight aria-hidden="true"/></button>
    </div>}
  </>;
}
