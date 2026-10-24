"use client";
import { useCallback, useSyncExternalStore } from "react";
import type useEmblaCarousel from "embla-carousel-react";
type CarouselApi = NonNullable<ReturnType<typeof useEmblaCarousel>[1]>;

export function useCarouselSelection(api: CarouselApi | undefined) {
  const subscribe = useCallback(
    (callback: () => void) => {
      if (!api) return () => {};
      api.on("select", callback).on("reInit", callback);
      return () => {
        api.off("select", callback).off("reInit", callback);
      };
    },
    [api],
  );
  return useSyncExternalStore(
    subscribe,
    () => api?.selectedScrollSnap() || 0,
    () => 0,
  );
}
