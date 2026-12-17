import { IMAGE_SIZES } from './imageSizes';

/** width/height of an optimized image (see npm run images), so the layout doesn't jump. */
export const sizeOf = (pathWithoutExt: string) => IMAGE_SIZES[pathWithoutExt] ?? {};

/**
 * For the main image at the top of a page: fetch it first. React 18 has no
 * typed fetchPriority prop, so it is passed as a plain attribute.
 */
export const HERO_IMG: Record<string, string> = { fetchpriority: 'high', decoding: 'async' };

/** For images further down the page. */
export const LAZY_IMG = { loading: 'lazy', decoding: 'async' } as const;
