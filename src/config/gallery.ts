/**
 * Real photographs of STYLE ME.
 *
 * To add or replace a photo: save it in `src/assets/photos/` using the `file`
 * name below (jpg, jpeg, png or webp all work). Missing files are skipped
 * automatically, and the gallery shows "photo coming soon" tiles until at
 * least one real photo is present.
 *
 * Only use genuine photos of the parlour here — never stock or AI images.
 */

export interface GalleryPhoto {
  /** File name without extension, inside src/assets/photos/. */
  file: string;
  alt: string;
  caption: string;
  /** Grid layout hint. */
  shape?: 'wide' | 'tall' | 'square';
}

export const galleryPhotos: GalleryPhoto[] = [
  {
    file: 'storefront',
    alt: 'STYLE ME shop front with signboard and window posters, Kanuru',
    caption: 'Our parlour, Kanuru',
    shape: 'tall',
  },
  {
    file: 'interior',
    alt: 'Inside STYLE ME: a customer in the styling chair with mirrors and the checkered floor',
    caption: 'Inside the parlour',
    shape: 'tall',
  },
  {
    file: 'parlour-1',
    alt: 'Inside STYLE ME Men’s Beauty Parlour',
    caption: 'At STYLE ME',
    shape: 'tall',
  },
  {
    file: 'parlour-2',
    alt: 'Inside STYLE ME Men’s Beauty Parlour',
    caption: 'At STYLE ME',
    shape: 'tall',
  },
];

/** Which gallery photo to show beside the About text. */
export const aboutPhotoFile = 'storefront';

const photoModules = import.meta.glob<string>('../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  import: 'default',
});

const photoUrls = new Map<string, string>();
for (const [path, url] of Object.entries(photoModules)) {
  const base = path.split('/').pop()!.replace(/\.[^.]+$/, '').toLowerCase();
  photoUrls.set(base, url);
}

export function photoUrl(file: string): string | undefined {
  return photoUrls.get(file.toLowerCase());
}

export interface ResolvedPhoto extends GalleryPhoto {
  src: string;
}

export const availablePhotos: ResolvedPhoto[] = galleryPhotos.flatMap((p) => {
  const src = photoUrl(p.file);
  return src ? [{ ...p, src }] : [];
});
