"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import type { CSSProperties } from "react";
import type { HotelPhoto } from "@/content/photography";
import { usePhotoViewer } from "./GalleryProvider";

export function PhotoButton({
  photo,
  items,
  index = 0,
  className = "",
  sizes = "100vw",
  priority = false,
  showIcon = true,
  reveal = false,
  title,
}: {
  photo: HotelPhoto;
  items?: HotelPhoto[];
  index?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
  showIcon?: boolean;
  reveal?: boolean;
  title?: string;
}) {
  const { openGallery, prepareGallery } = usePhotoViewer();
  const focal = {
    "--photo-focus": `${photo.focal.x}% ${photo.focal.y}%`,
    "--photo-mobile-focus": `${(photo.mobileFocal || photo.focal).x}% ${(photo.mobileFocal || photo.focal).y}%`,
  } as CSSProperties;
  return (
    <button
      className={`photo-button ${className}`}
      type="button"
      style={focal}
      data-image-reveal={reveal || undefined}
      onPointerEnter={prepareGallery}
      onFocus={prepareGallery}
      onClick={(event) =>
        openGallery(
          { items: items || [photo], index, title },
          event.currentTarget,
        )
      }
      aria-label={`View ${photo.alt} full screen`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        quality={
          photo.category === "Guests" || photo.category === "Gatherings"
            ? 85
            : 75
        }
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        draggable={false}
      />
      {showIcon && (
        <span className="photo-button__expand">
          <Expand aria-hidden="true" />
          <span>View photograph</span>
        </span>
      )}
    </button>
  );
}
