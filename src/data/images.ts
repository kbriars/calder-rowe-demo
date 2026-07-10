/**
 * Resolves photo filenames from site.ts to imported image assets.
 * To swap a photo: drop the new file into src/assets/photos/ and
 * update the matching `file:` entry in site.ts. Astro optimises
 * large JPGs automatically (though pre-scaling to ~1920px wide
 * keeps builds fast).
 */
import type { ImageMetadata } from "astro";

const photos = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/photos/*",
  { eager: true },
);

export function getPhoto(file: string): ImageMetadata {
  const match = photos[`../assets/photos/${file}`];
  if (!match) {
    throw new Error(
      `Photo "${file}" not found in src/assets/photos/. Check the filename in site.ts.`,
    );
  }
  return match.default;
}
