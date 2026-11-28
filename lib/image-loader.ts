// Keep in sync with WIDTHS in scripts/optimize-images.mjs.
const WIDTHS = [640, 1280, 1920, 2560]

/**
 * Maps `next/image` widths onto the pre-generated WebP variants.
 * `src` is the image base name, e.g. "hero" -> /images/hero-1280.webp
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const best = WIDTHS.find((w) => w >= width) ?? WIDTHS[WIDTHS.length - 1]
  return `/images/${src}-${best}.webp`
}
