# Image inventory and enhancement plan — historical record

The October 2026 redesign supersedes this earlier enhancement plan. Its current audit is in `docs/redesign/content-and-assets.md`, `content/content-audit.ts` and `artifacts/redesign/media-audit.json`. The redesigned pages use original hotel photography only; generated campaign files and enhancements are retained as archives. Premium and Non-AC originals have now been recovered from their matching room pages. The notes below describe the previous build.

No new photo collection was included with the supplied brief. The staging build therefore uses identifiable Hotel The Suncity photography recovered from the live site. Generic theme/demo photography was excluded.

The application source of truth is `content/media-manifest.ts`, which records category, room type where known, factual status, alt text, focal point, preferred aspect ratios, intended use, original path and enhanced path.

## Delivery inventory

| Asset group | Files | Treatment | Intended use |
|---|---:|---|---|
| Exterior | 1 original + 1 enhanced | Factual architectural enhancement; exact building and sign retained | Homepage hero, social preview, closing CTA |
| Executive room | 2 originals + 1 enhanced | Factual retouch only; no fixtures or amenities added | Homepage stay feature, representative room page |
| Superior room | 2 originals | Unedited recovered photographs | Future room templates after fact confirmation |
| Bathroom | 1 original | Unedited recovered photograph | Representative room gallery |
| Reception | 1 original | Unedited recovered photograph | Homepage arrival story |
| Banquet/events | 5 originals + 1 enhanced | One clearly labelled styled wedding visualisation; fixed hall architecture retained | Banquet/weddings page, event previews |
| Architecture | 1 original | Unedited recovered photograph | Homepage detail mosaic |
| Brand | logo + 1 interior emblem | Unedited | Header/footer and editorial detail |

## Generated enhancements

- `assets-source/enhanced-masters/exterior/hero-dusk.png` → `public/images/enhanced/exterior/hero-dusk.webp`
- `assets-source/enhanced-masters/rooms/double-executive-main.png` → `public/images/enhanced/rooms/double-executive-main.webp`
- `assets-source/enhanced-masters/banquet/wedding-reception-setup.png` → `public/images/enhanced/banquet/wedding-reception-setup.webp`

All originals are retained under `public/images/originals/` for comparison and future reprocessing. Enhanced WebP files are presentation derivatives; PNG masters remain outside the public delivery tree.

## New-photo intake still required

When the client photo collection arrives, ingest originals non-destructively and record filename, category, room/venue identity, factual-versus-styled status, focal point, aspect-ratio suitability, alt text and source rights before replacing any current asset. Highest priorities are a verified exterior hero, each sellable room type, bathrooms, restaurant/food, banquet configurations, guest services and nearby-place imagery with usage permission.
