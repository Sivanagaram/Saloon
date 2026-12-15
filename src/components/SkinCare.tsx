import { Sparkles } from 'lucide-react';
import { business } from '../config/business';
import { servicesIn } from '../config/services';
import { facialImage } from '../config/stock';
import { serviceEnquiryUrl, whatsappUrl } from '../utils/links';
import { ButtonLink } from './Button';
import { WhatsAppIcon } from './icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import './SkinCare.css';

const skinServices = servicesIn('skin');

export function SkinCare() {
  return (
    <section id="skin-care" className="section skin">
      <div className="container skin__grid">
        <Reveal className="skin__media">
          <picture>
            <source media="(min-width: 900px)" srcSet={facialImage.desktop} />
            <img src={facialImage.mobile} alt="" loading="lazy" decoding="async" />
          </picture>
          <span className="skin__tag">
            <Sparkles size={16} aria-hidden="true" /> Facial · D-Tan · Face Packs
          </span>
        </Reveal>

        <Reveal className="skin__body" delay={120}>
          <SectionHeading
            eyebrow="Skin & Face Care"
            title="Fresh Skin, Sharp Look"
            intro="A good look is more than a haircut. Treat your skin to a facial, D-Tan or a cream face pack while you're in the chair."
            align="left"
          />

          <ul className="skin__chips">
            {skinServices.map((s) => (
              <li key={s.id}>
                <a href={serviceEnquiryUrl(s.name)} target="_blank" rel="noopener noreferrer" className="skin__chip">
                  <span className="skin__chip-name">{s.name}</span>
                  <span className="skin__chip-desc">{s.description}</span>
                </a>
              </li>
            ))}
          </ul>

          <ButtonLink
            href={whatsappUrl(`Hello ${business.name}, I would like to know about your facial and skin care services.`)}
            external
            variant="gold"
            icon={<WhatsAppIcon size={18} />}
          >
            Ask about Skin Care
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
