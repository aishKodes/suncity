"use client";

import Image, { getImageProps } from "next/image";
import { IntentLink as Link } from "./IntentLink";
import { ArrowDown, ArrowUpRight, Expand } from "lucide-react";
import type { CSSProperties } from "react";
import { hotelFacts } from "@/content/hotel-facts";
import { heroScenes } from "@/content/photography";
import { SunMark } from "./BrandMark";
import { CinematicControls } from "./CinematicControls";
import { useCinematicPlayer } from "./useCinematicPlayer";
import { usePhotoViewer } from "./GalleryProvider";

export function CinematicHero() {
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
  } = useCinematicPlayer(heroScenes.length);
  const { openGallery, prepareGallery } = usePhotoViewer();
  const current = heroScenes[state.index];
  return (
    <section
      ref={root}
      className="cinematic-hero cinema"
      data-cinematic-hero
      data-opening={
        state.index === 0 && state.mounted.length < heroScenes.length
      }
      data-running={running}
      data-active-slide={state.index}
      data-reduced-motion={reduced}
      aria-roledescription="carousel"
      aria-label="The Suncity, in moments"
      {...gestureProps}
    >
      <div className="cinema__photographs" aria-hidden="true">
        {heroScenes.map(
          (scene, index) =>
            state.mounted.includes(index) && (
              <figure
                key={scene.photo.id}
                className={`cinema__frame ${state.index === index ? "is-current" : ""}`}
                data-photo={scene.photo.id}
                style={
                  {
                    "--photo-focus": `${scene.photo.focal.x}% ${scene.photo.focal.y}%`,
                    "--photo-mobile-focus": scene.photo.mobileSrc ? "50% 50%" : `${(scene.photo.mobileFocal || scene.photo.focal).x}% ${(scene.photo.mobileFocal || scene.photo.focal).y}%`,
                  } as CSSProperties
                }
              >
                <picture>
                  {scene.photo.mobileSrc && (
                    <source media="(max-width: 700px)" sizes="100vw" srcSet={getImageProps({
                      src: scene.photo.mobileSrc, alt: scene.photo.alt,
                      width: 1200, height: 1600, sizes: "100vw",
                    }).props.srcSet} />
                  )}
                  <Image
                    src={scene.photo.src}
                    alt={scene.photo.alt}
                    fill
                    sizes="100vw"
                    loading="eager"
                    fetchPriority={index === 0 ? "high" : "low"}
                    decoding={index === 0 ? "sync" : "async"}
                    onLoad={(event) => {
                      const image = event.currentTarget;
                      void image
                        .decode()
                        .catch(() => {})
                        .then(() => loaded(index));
                    }}
                    onError={failed}
                    draggable={false}
                  />
                </picture>
              </figure>
            ),
        )}
      </div>
      <div className="cinematic-hero__shade" />
      <div className="cinematic-hero__location">
        <SunMark />
        <span>
          Patrapada, Bhubaneswar
          <br />
          Odisha, India
        </span>
      </div>
      <div
        className="cinematic-hero__caption container"
        aria-live={running ? "off" : "polite"}
      >
        <div key={current.photo.id} className="cinematic-hero__words">
          <p className="kicker kicker--light">{current.label}</p>
          <h1>
            {current.title}
            <br />
            <em>{current.italic}</em>
          </h1>
          <p className="cinematic-hero__description">{current.description}</p>
          <div className="cinematic-hero__actions">
            <a
              className="button button--light"
              href={hotelFacts.booking.url}
              target="_blank"
              rel="noreferrer"
              data-track="book_click"
              data-track-label="cinematic-hero"
            >
              Reserve a stay <ArrowUpRight aria-hidden="true" />
            </a>
            <Link className="text-link" href={current.href}>
              {current.action} <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      <div className="cinematic-hero__bottom container">
        <CinematicControls
          labels={heroScenes.map((scene) => scene.photo.alt)}
          index={state.index}
          playing={state.playing}
          running={running}
          reduced={reduced}
          progress={progress}
          select={request}
          pause={pause}
          play={play}
          label="hero"
        />
        <div className="cinematic-hero__aside">
          <button
            type="button"
            onPointerEnter={prepareGallery}
            onFocus={prepareGallery}
            onClick={(event) =>
              openGallery(
                {
                  items: heroScenes.map((scene) => scene.photo),
                  index: state.index,
                  title: "The Suncity, in moments",
                },
                event.currentTarget,
              )
            }
          >
            <Expand aria-hidden="true" />A closer look
          </button>
          <a href="#arrival">
            Step inside <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </div>
      {state.pending !== null && (
        <span className="sr-only" role="status">
          Preparing the next photograph
        </span>
      )}
      {state.failed && (
        <span className="cinema__error" role="status">
          This photograph could not load. You can continue exploring the hotel
          below.
        </span>
      )}
    </section>
  );
}
