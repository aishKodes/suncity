"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import type { HotelPhoto } from "@/content/photography";
import { useCinematicPlayer } from "./useCinematicPlayer";
import { CinematicControls } from "./CinematicControls";
import { usePhotoViewer } from "./GalleryProvider";

export function BanquetShowcase({
  items,
  title = "The Suncity event spaces",
  priority = false,
}: {
  items: HotelPhoto[];
  title?: string;
  priority?: boolean;
}) {
  const {
    state,
    root,
    progress,
    running,
    reduced,
    gestureProps,
    request,
    pause,
    play,
    loaded,
    failed,
  } = useCinematicPlayer(items.length, false);
  const { openGallery, prepareGallery } = usePhotoViewer();
  return (
    <section
      ref={root}
      className="banquet-showcase cinema"
      data-active-slide={state.index}
      data-running={running}
      data-reduced-motion={reduced}
      aria-label={title}
      aria-roledescription="carousel"
      {...gestureProps}
    >
      <div className="banquet-showcase__stage">
        <div className="cinema__photographs">
          {items.map(
            (photo, index) =>
              state.mounted.includes(index) && (
                <figure
                  key={photo.id}
                  className={`cinema__frame ${state.index === index ? "is-current" : ""}`}
                  aria-hidden={state.index !== index}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="100vw"
                    quality={85}
                    loading={priority || index > 0 ? "eager" : "lazy"}
                    fetchPriority={priority && index === 0 ? "high" : undefined}
                    onLoad={(event) => {
                      void event.currentTarget
                        .decode()
                        .catch(() => {})
                        .then(() => loaded(index));
                    }}
                    onError={failed}
                    draggable={false}
                    style={{
                      objectPosition: `${photo.focal.x}% ${photo.focal.y}%`,
                    }}
                  />
                </figure>
              ),
          )}
        </div>
        <div className="banquet-showcase__scrim" />
        <button
          className="banquet-showcase__open"
          type="button"
          onPointerEnter={prepareGallery}
          onFocus={prepareGallery}
          onClick={(event) =>
            openGallery(
              { items, index: state.index, title },
              event.currentTarget,
            )
          }
        >
          <Expand aria-hidden="true" />
          <span>
            View the space
            <br />
            <small>
              {String(state.index + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")} photographs
            </small>
          </span>
        </button>
        <p
          className="banquet-showcase__caption"
          aria-live={running ? "off" : "polite"}
        >
          {items[state.index].caption}
        </p>
      </div>
      <CinematicControls
        labels={items.map((photo) => photo.alt)}
        index={state.index}
        playing={state.playing}
        running={running}
        reduced={reduced}
        progress={progress}
        select={request}
        pause={pause}
        play={play}
        label="venue"
      />
    </section>
  );
}
