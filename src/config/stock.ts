/**
 * Decorative mood photography (NOT photos of the parlour).
 * Used only for the hero, service cards, skin-care section and booking banner — never in the Gallery,
 * which is reserved for genuine photos of the parlour.
 *
 * All images are from Unsplash, free to use under the Unsplash License
 * (https://unsplash.com/license). Attribution is not required; sources are kept here.
 */
import banner900 from '../assets/stock/banner-900.webp';
import banner1920 from '../assets/stock/banner-1920.webp';
import facial800 from '../assets/stock/facial-800.webp';
import facial1400 from '../assets/stock/facial-1400.webp';
import beard from '../assets/stock/beard.webp';
import haircut from '../assets/stock/haircut.webp';
import hero900 from '../assets/stock/hero-900.webp';
import hero1920 from '../assets/stock/hero-1920.webp';
import shave from '../assets/stock/shave.webp';
import type { ServiceIcon } from './services';

export interface ResponsiveImage {
  mobile: string;
  desktop: string;
}

export const heroImage: ResponsiveImage = { mobile: hero900, desktop: hero1920 };
export const facialImage: ResponsiveImage = { mobile: facial800, desktop: facial1400 };
export const bannerImage: ResponsiveImage = { mobile: banner900, desktop: banner1920 };

export const serviceImages: Record<ServiceIcon, string> = {
  haircut,
  shave,
  beard,
};

/** Source pages on Unsplash, for the record. */
export const stockSources = {
  hero: 'https://unsplash.com/photos/1Ig9rw7aC5g',
  haircut: 'https://unsplash.com/photos/tWzR3llIMsY',
  shave: 'https://unsplash.com/photos/y9xnUFMFGKw',
  beard: 'https://unsplash.com/photos/1Pmp9uxK8X8',
  banner: 'https://unsplash.com/photos/QDV80LO1VUQ',
  facial: 'https://unsplash.com/photos/hX9V80PDxrQ',
};
