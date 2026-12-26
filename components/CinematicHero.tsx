"use client";

import Image, { getImageProps } from "next/image";
import { IntentLink as Link } from "./IntentLink";
import { ArrowDown, ArrowUpRight, Images } from "lucide-react";
import type { CSSProperties } from "react";

import { heroScenes } from "@/content/photography";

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
  const opening = heroScenes[0].photo;
  const openingDesktop = getImageProps({
    src: opening.src,
    alt: opening.alt,
    quality: 85,
    width: opening.width,
    height: opening.height,
    sizes: "100vw",
  }).props;
  const openingMobile = getImageProps({
    src: opening.src,
    alt: opening.alt,
    quality: 85,
    width: opening.width,
    height: opening.height,
    sizes: "max(100vw, 135svh)",
  }).props;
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
      <link
        rel="preload"
        as="image"
        href={openingMobile.src}
        imageSrcSet={openingMobile.srcSet}
        imageSizes={openingMobile.sizes}
        media="(max-width: 700px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={openingDesktop.src}
        imageSrcSet={openingDesktop.srcSet}
        imageSizes="100vw"
        media="(min-width: 701px)"
        fetchPriority="high"
      />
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
                    "--photo-mobile-focus": scene.photo.mobileSrc
                      ? "50% 50%"
                      : `${(scene.photo.mobileFocal || scene.photo.focal).x}% ${(scene.photo.mobileFocal || scene.photo.focal).y}%`,
                  } as CSSProperties
                }
              >
                <picture>
                  {index === 0 ? (
                    <source
                      media="(max-width: 700px)"
                      sizes={openingMobile.sizes}
                      srcSet={openingMobile.srcSet}
                    />
                  ) : (
                    scene.photo.mobileSrc && (
                      <source
                        media="(max-width: 700px)"
                        sizes="100vw"
                        srcSet={
                          getImageProps({
                            src: scene.photo.mobileSrc,
                            alt: scene.photo.alt,
                            width: 1200,
                            height: 1600,
                            sizes: "100vw",
                          }).props.srcSet
                        }
                      />
                    )
                  )}
                  <Image
                    src={scene.photo.src}
                    alt={scene.photo.alt}
                    quality={index === 0 ? 85 : 75}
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
      <div className="cinematic-hero__caption container">
        <div className="cinematic-hero__words">
          <p className="kicker kicker--light">Patrapada · Bhubaneswar</p>
          <h1>
            <span>Hotel The</span> Suncity
          </h1>
          <p className="cinematic-hero__description">
            A quiet stay near AIIMS and Khandagiri, with Odisha’s temples and
            coast within reach.
          </p>
          <div className="cinematic-hero__actions">
            <Link className="hero-explore" href={current.href}>
              {current.action} <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link className="hero-tours" href="/sightseeing-tours/">
              Explore Odisha <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      <div className="cinematic-hero__bottom container">
        <a className="hero-scroll" href="#stay" aria-label="Scroll to rooms">
          <ArrowDown aria-hidden="true" />
        </a>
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
            aria-label={"View " + current.label + " photo full screen"}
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
            <Images aria-hidden="true" /> <span>{current.label}</span>
          </button>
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
