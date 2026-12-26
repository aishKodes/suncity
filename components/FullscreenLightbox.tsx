"use client";

import { useEffect, useMemo, useRef } from "react";
import Lightbox, { type SlideshowRef } from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Counter from "yet-another-react-lightbox/plugins/counter";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import {
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { thumbnailUrl, type HotelPhoto } from "@/content/photography";
import { useReducedMotion } from "./useMotionPreference";
import { containDialogFocus } from "./dialog-focus";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/plugins/counter.css";
import "./FullscreenLightbox.css";

export default function FullscreenLightbox({
  items,
  index,
  title,
  open,
  close,
  exited,
}: {
  items: HotelPhoto[];
  index: number;
  title: string;
  open: boolean;
  close: () => void;
  exited: () => void;
}) {
  const reduced = useReducedMotion();
  const slideshow = useRef<SlideshowRef>(null);
  const root = useRef<HTMLDivElement | null>(null);
  const slides = useMemo(
    () =>
      items.map((item) => ({
        src: item.src,
        alt: item.alt,
        width: item.width,
        height: item.height,
        title: item.caption,
        description:
          item.category === "Guests"
            ? "Hotel The Suncity · Guest album"
            : "Hotel The Suncity · Original property photography",
        thumbnail: thumbnailUrl(item),
        srcSet: [
          ...[384, 640, 750, 828, 1080, 1200, 1920]
            .filter((width) => width < item.width)
            .map((width) => ({
              src: `/_next/image/?url=${encodeURIComponent(item.src)}&w=${width}&q=${item.category === "Guests" || item.category === "Gatherings" ? 85 : 75}`,
              width,
              height: Math.round((width * item.height) / item.width),
            })),
          { src: item.src, width: item.width, height: item.height },
        ],
      })),
    [items],
  );
  useEffect(() => {
    const pause = () => {
      if (document.hidden) slideshow.current?.pause();
    };
    document.addEventListener("visibilitychange", pause);
    return () => document.removeEventListener("visibilitychange", pause);
  }, []);
  useEffect(() => {
    if (reduced) slideshow.current?.pause();
  }, [reduced]);
  function pauseOnInteraction(target: EventTarget | null) {
    if (target instanceof Element && !target.closest("[data-gallery-playback]"))
      slideshow.current?.pause();
  }
  return (
    <Lightbox
      open={open}
      close={close}
      index={index}
      slides={slides}
      plugins={[Captions, Counter, Thumbnails, Zoom, Slideshow]}
      className="suncity-lightbox"
      controller={{ aria: true, closeOnBackdropClick: true }}
      portal={{
        container: {
          "aria-label": title,
          onFocusCapture: (event) => pauseOnInteraction(event.target),
          onPointerDownCapture: (event) => pauseOnInteraction(event.target),
          onKeyDownCapture: (event) => {
            containDialogFocus(event);
            if (event.key !== "Tab") pauseOnInteraction(event.target);
          },
        },
      }}
      carousel={{
        preload: 1,
        imageFit: "contain",
        finite: items.length === 1,
        padding: "36px",
      }}
      animation={{
        fade: reduced ? 0 : 280,
        swipe: reduced ? 0 : 400,
        zoom: reduced ? 0 : 250,
      }}
      captions={{ descriptionTextAlign: "center", descriptionMaxLines: 1 }}
      counter={{ container: { "aria-live": "polite" } }}
      thumbnails={{
        width: 88,
        height: 62,
        borderRadius: 0,
        border: 1,
        padding: 3,
        gap: 10,
        vignette: false,
        imageFit: "contain",
      }}
      zoom={{ maxZoomPixelRatio: 2, zoomInMultiplier: 1.7 }}
      slideshow={{ ref: slideshow, autoplay: false, delay: 6500 }}
      labels={{
        Close: "Close photo gallery",
        Next: "Next photograph",
        Previous: "Previous photograph",
        "Zoom in": "Zoom in",
        "Zoom out": "Zoom out",
      }}
      render={{
        iconPrev: () => <ArrowLeft />,
        iconNext: () => <ArrowRight />,
        iconClose: () => <X />,
        iconZoomIn: () => <ZoomIn />,
        iconZoomOut: () => <ZoomOut />,
        buttonSlideshow: ({ playing, disabled, play, pause }) =>
          reduced || items.length < 2 ? null : (
            <button
              type="button"
              className="yarl__button"
              data-gallery-playback
              aria-label={
                playing ? "Pause photo slideshow" : "Play photo slideshow"
              }
              title={playing ? "Pause photo slideshow" : "Play photo slideshow"}
              disabled={disabled}
              onClick={playing ? pause : play}
            >
              {playing ? (
                <Pause aria-hidden="true" />
              ) : (
                <Play aria-hidden="true" />
              )}
            </button>
          ),
      }}
      on={{
        entered: () => {
          root.current =
            document.querySelector<HTMLDivElement>(".suncity-lightbox");
        },
        exiting: () => slideshow.current?.pause(),
        exited,
        zoom: ({ zoom }) => {
          const viewer =
            root.current ||
            document.querySelector<HTMLDivElement>(".suncity-lightbox");
          if (viewer) viewer.dataset.zoom = zoom.toFixed(2);
        },
      }}
    />
  );
}
