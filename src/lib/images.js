/**
 * Build a srcset for an Unsplash URL using its image CDN (auto WebP/AVIF, sized per width).
 * Returns null for other hosts, which cannot be resized.
 */
export function unsplashSrcSet(url, widths = [320, 480, 640]) {
  if (!url.includes("images.unsplash.com")) return null;
  const base = url.split("?")[0];
  const at = (w) => `${base}?auto=format&fit=crop&w=${w}&q=70`;
  return { src: at(widths[1]), srcSet: widths.map((w) => `${at(w)} ${w}w`).join(", ") };
}
