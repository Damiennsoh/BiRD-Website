/** Photographs bundled with the site, used when the gallery has no published photos yet. */
export const FALLBACK_PHOTOS = ['/images/community-group.jpg', '/images/team-workshop.jpg'];

/**
 * Picks the photo for a homepage card. Uses the published gallery photo at
 * `index` when available, otherwise cycles through the bundled photos.
 */
export function cardImage(images: string[], index: number): string {
  return images[index] ?? FALLBACK_PHOTOS[index % FALLBACK_PHOTOS.length];
}
