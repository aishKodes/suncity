"use client";

import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { containDialogFocus } from "./dialog-focus";

export type Photo = { src: string; alt: string; caption?: string };

export function PhotoGallery({
  items,
  label = "Hotel photographs",
  className = "",
}: {
  items: Photo[];
  label?: string;
  className?: string;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const touch = useRef<number | null>(null);
  const next = (step: number) =>
    setSelected((value) => (value + step + items.length) % items.length);
  useEffect(() => {
    if (!open) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = before;
    };
  }, [open]);
  if (!items.length) return null;
  return (
    <>
      <div className={`photo-gallery ${className}`} aria-label={label}>
        {items.map((item, index) => (
          <figure key={item.src}>
            <button
              type="button"
              onClick={() => {
                setSelected(index);
                setOpen(true);
                modal.current?.showModal();
              }}
              aria-label={`View ${item.alt} full screen`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 700px) 90vw, (max-width: 1100px) 50vw, 60vw"
              />
              <span className="photo-gallery__expand">
                <ArrowUpRight aria-hidden="true" />
              </span>
            </button>
            <figcaption>
              <span>{item.caption || item.alt}</span>
              <small>
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </small>
            </figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={modal}
        className="lightbox"
        aria-label={label}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) modal.current?.close();
        }}
        onKeyDown={(event) => {
          containDialogFocus(event);
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            next(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            next(1);
          }
        }}
      >
        <button
          className="lightbox__close"
          type="button"
          onClick={() => modal.current?.close()}
          aria-label="Close gallery"
          autoFocus
        >
          <X aria-hidden="true" />
        </button>
        {open && (
          <>
            <figure
              onTouchStart={(event) => {
                touch.current = event.changedTouches[0].clientX;
              }}
              onTouchEnd={(event) => {
                if (touch.current !== null) {
                  const delta = event.changedTouches[0].clientX - touch.current;
                  if (Math.abs(delta) > 45) next(delta > 0 ? -1 : 1);
                }
                touch.current = null;
              }}
            >
              <Image
                src={items[selected].src}
                alt={items[selected].alt}
                fill
                sizes="(max-width: 700px) 94vw, 85vw"
              />
              <figcaption aria-live="polite">
                {items[selected].alt}
                <small>
                  {selected + 1} / {items.length}
                </small>
              </figcaption>
            </figure>
            {items.length > 1 && (
              <div className="lightbox__controls">
                <button
                  type="button"
                  onClick={() => next(-1)}
                  aria-label="Previous photograph"
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
                <span>Explore the photographs</span>
                <button
                  type="button"
                  onClick={() => next(1)}
                  aria-label="Next photograph"
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  );
}
