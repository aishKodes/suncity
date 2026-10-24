"use client";
import { useEffect, useRef, useState } from "react";
import { photoById } from "@/content/photography";
import { PhotoButton } from "./PhotoButton";
import { useReducedMotion } from "./useMotionPreference";

const stories = [
  {
    photo: photoById("corridor"),
    label: "01 / The passage",
    title: "A quieter rhythm.",
    copy: "Timber lines and cream stone. A pause between the room, the city and the next thing on your day.",
  },
  {
    photo: photoById("emblem"),
    label: "02 / The signature",
    title: "Warmth has a shape.",
    copy: "The sculptural sun at reception is a familiar detail of The Suncity. A little light, made into a welcome.",
  },
  {
    photo: photoById("reception"),
    label: "03 / The welcome",
    title: "Room to feel at ease.",
    copy: "A seat in the lounge, daylight through the glass and the first conversation of your stay. An arrival, made simple.",
  },
];
export function StickyVisualStory() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    const nodes =
      root.current?.querySelectorAll<HTMLElement>("[data-story-step]");
    if (!nodes) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting)
            setActive(Number((entry.target as HTMLElement).dataset.storyStep));
        }
      },
      { rootMargin: "-28% 0px -30% 0px", threshold: 0 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className="sticky-story container"
      ref={root}
      data-active-story={active}
      data-reduced-motion={reduced}
    >
      <div className="sticky-story__visual">
        {stories.map((story, index) => (
          <div
            key={story.photo.id}
            className={`sticky-story__frame ${active === index ? "is-current" : ""}`}
            aria-hidden={active !== index}
            inert={active !== index}
          >
            <PhotoButton
              photo={story.photo}
              items={stories.map((item) => item.photo)}
              index={index}
              sizes="(max-width: 700px) 100vw, 57vw"
              title="The character of The Suncity"
            />
            <span>{story.photo.caption}</span>
          </div>
        ))}
      </div>
      <div className="sticky-story__steps">
        {stories.map((story, index) => (
          <article
            key={story.photo.id}
            data-story-step={index}
            className={active === index ? "is-current" : ""}
          >
            <p className="kicker">{story.label}</p>
            <h3>{story.title}</h3>
            <p>{story.copy}</p>
            <span className="sticky-story__rule" />
          </article>
        ))}
      </div>
    </div>
  );
}
