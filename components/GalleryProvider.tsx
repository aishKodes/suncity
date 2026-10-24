"use client";

import dynamic from "next/dynamic";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { HotelPhoto } from "@/content/photography";

const loadViewer = () => import("./FullscreenLightbox");
const Viewer = dynamic(loadViewer, {
  ssr: false,
  loading: () => (
    <div className="gallery-loading" role="status">
      <span>Opening the photographs…</span>
    </div>
  ),
});
type GalleryRequest = { items: HotelPhoto[]; index?: number; title?: string };
type GalleryApi = {
  openGallery: (request: GalleryRequest, trigger?: HTMLElement) => void;
  prepareGallery: () => void;
};
const GalleryContext = createContext<GalleryApi | null>(null);

export function GalleryProvider({ children }: { children: ReactNode }) {
  const [gallery, setGallery] = useState<
    (GalleryRequest & { open: boolean }) | null
  >(null);
  useEffect(() => {
    if (!gallery) return;
    // Let native Back/Forward navigation dismiss the overlay, without adding history entries.
    const dismiss = () => setGallery(null);
    window.addEventListener("popstate", dismiss);
    return () => window.removeEventListener("popstate", dismiss);
  }, [gallery]);
  const trigger = useRef<HTMLElement | null>(null);
  const openGallery = useCallback(
    (request: GalleryRequest, source?: HTMLElement) => {
      if (!request.items.length) return;
      trigger.current =
        source ||
        (document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null);
      window.dispatchEvent(new Event("suncity:gallery-open"));
      setGallery({ ...request, open: true });
    },
    [],
  );
  const prepareGallery = useCallback(() => {
    void loadViewer();
  }, []);
  return (
    <GalleryContext.Provider value={{ openGallery, prepareGallery }}>
      {children}
      {gallery && (
        <Viewer
          items={gallery.items}
          index={gallery.index || 0}
          title={gallery.title || "The Suncity photographs"}
          open={gallery.open}
          close={() =>
            setGallery((value) => value && { ...value, open: false })
          }
          exited={() => {
            setGallery(null);
            trigger.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </GalleryContext.Provider>
  );
}

export function usePhotoViewer() {
  const context = useContext(GalleryContext);
  if (!context) throw new Error("Property galleries require GalleryProvider");
  return context;
}
