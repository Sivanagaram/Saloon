import { Phone } from 'lucide-react';
import { business } from '../config/business';
import { telUrl, whatsappUrl } from '../utils/links';
import { WhatsAppIcon } from './icons';
import './FloatingActions.css';

/** Floating WhatsApp button (all screens) plus a call button on phones. */
export function FloatingActions() {
  return (
    <div className="floating">
      <a className="floating__btn floating__btn--call" href={telUrl} aria-label={`Call ${business.name} on ${business.phoneDisplay}`}>
        <Phone size={22} />
      </a>
      <a
        className="floating__btn floating__btn--wa"
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Book an appointment on WhatsApp"
      >
        <WhatsAppIcon size={28} />
        <span className="floating__label">Book on WhatsApp</span>
      </a>
    </div>
  );
}
