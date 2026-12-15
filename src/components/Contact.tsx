import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { business } from '../config/business';
import { mapsDirectionsUrl, mapsEmbedUrl, telUrl, whatsappUrl } from '../utils/links';
import { ButtonLink } from './Button';
import { WhatsAppIcon } from './icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import './Contact.css';

export function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeading
          eyebrow="Visit or Book"
          title="Opening Hours & Contact"
          intro="Book on WhatsApp, give us a call, or get directions to the parlour."
        />

        <div className="contact__grid">
          <Reveal className="hours-card">
            <Clock size={30} strokeWidth={1.4} className="hours-card__icon" aria-hidden="true" />
            <p className="hours-card__label">Opening Hours</p>
            <p className="hours-card__time">
              <span>8:00 AM</span>
              <span className="hours-card__sep" aria-hidden="true">–</span>
              <span className="sr-only">to</span>
              <span>10:00 PM</span>
            </p>
            <ButtonLink href={whatsappUrl()} external variant="gold" icon={<WhatsAppIcon size={18} />}>
              Book on WhatsApp
            </ButtonLink>
          </Reveal>

          <Reveal className="contact-card" delay={90}>
            <ul className="contact-card__list">
              <li>
                <span className="contact-card__icon">
                  <Phone size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="contact-card__label">Phone</p>
                  <a className="contact-card__value" href={telUrl}>
                    {business.phoneDisplay}
                  </a>
                </div>
              </li>
              <li>
                <span className="contact-card__icon contact-card__icon--wa">
                  <WhatsAppIcon size={20} />
                </span>
                <div>
                  <p className="contact-card__label">WhatsApp</p>
                  <a className="contact-card__value" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                </div>
              </li>
              <li>
                <span className="contact-card__icon">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="contact-card__label">Address</p>
                  <address className="contact-card__value contact-card__value--plain">{business.address}</address>
                </div>
              </li>
              <li>
                <span className="contact-card__icon">
                  <Clock size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="contact-card__label">Opening Hours</p>
                  <p className="contact-card__value contact-card__value--plain">{business.openingHours}</p>
                </div>
              </li>
            </ul>
            <div className="contact-card__actions">
              <ButtonLink href={mapsDirectionsUrl} external variant="dark" icon={<Navigation size={18} />}>
                Get Directions
              </ButtonLink>
              <ButtonLink href={telUrl} variant="gold" icon={<Phone size={18} />}>
                Call Now
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal className="map-card" delay={180}>
            <iframe
              title={`Map showing ${business.name}, ${business.address}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
