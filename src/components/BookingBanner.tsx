import { Phone } from 'lucide-react';
import { business } from '../config/business';
import { bannerImage } from '../config/stock';
import { telUrl, whatsappUrl } from '../utils/links';
import { ButtonLink } from './Button';
import { WhatsAppIcon } from './icons';
import { Reveal } from './Reveal';
import './BookingBanner.css';

export function BookingBanner() {
  return (
    <section className="banner" aria-labelledby="banner-title">
      <picture className="banner__bg">
        <source media="(min-width: 768px)" srcSet={bannerImage.desktop} />
        <img src={bannerImage.mobile} alt="" loading="lazy" decoding="async" />
      </picture>
      <div className="container">
        <Reveal className="banner__inner">
          <p className="banner__eyebrow">Book your chair</p>
          <h2 id="banner-title" className="banner__title">
            Ready for a <em>fresh look?</em>
          </h2>
          <p className="banner__text">
            Send us a message on WhatsApp and we'll confirm your time. Open {business.openingHours}.
          </p>
          <div className="banner__actions">
            <ButtonLink href={whatsappUrl()} external variant="whatsapp" icon={<WhatsAppIcon size={20} />}>
              Book on WhatsApp
            </ButtonLink>
            <ButtonLink href={telUrl} variant="outline" icon={<Phone size={18} />}>
              {business.phoneDisplay}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
