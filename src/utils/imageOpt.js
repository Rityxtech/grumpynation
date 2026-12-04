/**
 * Rewrites Unsplash URLs to serve right-sized WebP images instead of multi-megabyte originals.
 */
export function optimizeImageUrl(url, width = 600, quality = 75) {
  if (!url || typeof url !== 'string' || !url.includes('images.unsplash.com')) {
    return url;
  }
  try {
    const parsed = new URL(url);
    parsed.searchParams.set('auto', 'format');
    parsed.searchParams.set('fit', 'crop');
    parsed.searchParams.set('fm', 'webp');
    parsed.searchParams.set('w', String(width));
    parsed.searchParams.set('q', String(quality));
    return parsed.toString();
  } catch {
    return url;
  }
}

export function buildImageSrcSet(url, widths = [400, 800], quality = 75) {
  if (!url || typeof url !== 'string' || !url.includes('images.unsplash.com')) {
    return undefined;
  }
  return widths.map((w) => `${optimizeImageUrl(url, w, quality)} ${w}w`).join(', ');
}
