import { Clock, MapPin, Phone } from 'lucide-react';
import { business } from '../config/business';
import { navLinks } from '../config/navigation';
import { mapsDirectionsUrl, telUrl, whatsappUrl } from '../utils/links';
import { WhatsAppIcon } from './icons';
import './Footer.css';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <p className="footer__name">{business.name}</p>
          <p className="footer__cat">{business.category}</p>
          <p className="footer__tagline">{business.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <p className="footer__heading">Quick Links</p>
          <ul className="footer__links">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="footer__heading">Contact</p>
          <ul className="footer__contact">
            <li>
              <MapPin size={17} aria-hidden="true" />
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">
                {business.address}
              </a>
            </li>
            <li>
              <Phone size={17} aria-hidden="true" />
              <a href={telUrl}>{business.phoneDisplay}</a>
            </li>
            <li>
              <WhatsAppIcon size={17} />
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                WhatsApp Booking
              </a>
            </li>
            <li>
              <Clock size={17} aria-hidden="true" />
              <span>{business.openingHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {business.name} – {business.category}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
