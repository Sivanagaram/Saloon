import { useCallback, useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Navigation, X } from 'lucide-react';
import { business } from '../config/business';
import { availablePhotos } from '../config/gallery';
import { mapsDirectionsUrl, whatsappUrl } from '../utils/links';
import { ButtonLink } from './Button';
import { WhatsAppIcon } from './icons';
import { SectionHeading } from './SectionHeading';
import './Gallery.css';

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const count = availablePhotos.length;

  const close = useCallback(() => setActive(null), []);
  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + count) % count)),
    [count],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.classList.add('nav-open');
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('nav-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [active, close, step]);

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <SectionHeading
          eyebrow="Gallery"
          title={`Inside ${business.name}`}
          intro="Real photos from our parlour."
        />

        {count > 0 ? (
          <ul className="gallery__grid">
            {availablePhotos.map((p, i) => (
              <li key={p.file} className={`gallery__item gallery__item--${p.shape ?? 'square'}`}>
                <button type="button" className="gallery__btn" onClick={() => setActive(i)} aria-label={`Open photo: ${p.caption}`}>
                  <img src={p.src} alt={p.alt} loading="lazy" decoding="async" />
                  <span className="gallery__caption">{p.caption}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="gallery__empty">
            <Camera size={34} strokeWidth={1.3} aria-hidden="true" />
            <p className="gallery__empty-title">Photos of our parlour are on the way</p>
            <p className="gallery__empty-text">Until then, come and see us in person on {business.street}.</p>
            <div className="gallery__empty-actions">
              <ButtonLink href={mapsDirectionsUrl} external variant="gold" icon={<Navigation size={18} />}>
                Get Directions
              </ButtonLink>
              <ButtonLink href={whatsappUrl()} external variant="dark" icon={<WhatsAppIcon size={18} />}>
                Book on WhatsApp
              </ButtonLink>
            </div>
          </div>
        )}
      </div>

      {active !== null && availablePhotos[active] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <button type="button" className="lightbox__close" onClick={close} aria-label="Close photo">
            <X size={26} />
          </button>
          {count > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--prev"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={28} />
            </button>
          )}
          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <img src={availablePhotos[active].src} alt={availablePhotos[active].alt} />
            <figcaption>
              {availablePhotos[active].caption}
              <span>
                {active + 1} / {count}
              </span>
            </figcaption>
          </figure>
          {count > 1 && (
            <button
              type="button"
              className="lightbox__nav lightbox__nav--next"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next photo"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
