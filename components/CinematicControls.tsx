"use client";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { RefObject } from "react";

export function CinematicControls({
  labels,
  index,
  playing,
  running,
  reduced,
  progress,
  select,
  pause,
  play,
  label,
}: {
  labels: string[];
  index: number;
  playing: boolean;
  running: boolean;
  reduced: boolean;
  progress: RefObject<HTMLSpanElement | null>;
  select: (index: number) => void;
  pause: () => void;
  play: () => void;
  label: string;
}) {
  if (labels.length < 2) return null;
  return (
    <div
      className="cinema-controls"
      role="group"
      aria-label={`${label} controls`}
    >
      <div
        className="cinema-controls__progress"
        aria-label="Choose a photograph"
      >
        {labels.map((item, i) => (
          <button
            key={item}
            type="button"
            aria-label={`Show ${item}`}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            <span className="cinema-controls__number">0{i + 1}</span>
            <span className="cinema-controls__track">
              <span
                key={`${index}-${i}`}
                ref={i === index ? progress : undefined}
                style={{ transform: `scaleX(${i < index ? 1 : 0})` }}
              />
            </span>
          </button>
        ))}
      </div>
      <div className="cinema-controls__buttons">
        <button
          type="button"
          className="circle-control"
          aria-label={`Previous ${label} photograph`}
          onClick={() => select(index - 1)}
        >
          <ArrowLeft aria-hidden="true" />
        </button>
        <button
          type="button"
          className="circle-control"
          aria-label={
            playing && !reduced
              ? `Pause ${label} slideshow`
              : `Play ${label} slideshow`
          }
          title={
            reduced ? "Automatic movement is off for reduced motion" : undefined
          }
          disabled={reduced}
          onPointerDown={(event) => event.preventDefault()}
          onClick={playing ? pause : play}
        >
          {playing && !reduced ? (
            <Pause aria-hidden="true" />
          ) : (
            <Play aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          className="circle-control"
          aria-label={`Next ${label} photograph`}
          onClick={() => select(index + 1)}
        >
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
      <span className="cinema-controls__status" aria-live="polite">
        {reduced
          ? "Still moments · Reduced motion"
          : running
            ? "A moment, in motion"
            : "Slideshow paused"}
      </span>
    </div>
  );
}
