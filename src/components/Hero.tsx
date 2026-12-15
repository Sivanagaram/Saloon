import { CalendarCheck, ChevronDown, Clock, MapPin, Phone } from 'lucide-react';
import { business } from '../config/business';
import { formatPrice, services } from '../config/services';
import { heroImage } from '../config/stock';
import { telUrl, whatsappUrl } from '../utils/links';
import { ButtonLink } from './Button';
import './Hero.css';

const pricedServices = services.filter((s) => s.price !== null);

export function Hero() {
  return (
    <section id="home" className="hero">
      <picture className="hero__bg">
        <source media="(min-width: 768px)" srcSet={heroImage.desktop} />
        <img src={heroImage.mobile} alt="" fetchPriority="high" decoding="async" />
      </picture>
      <div className="hero__veil" aria-hidden="true" />
      <div className="hero__frame" aria-hidden="true" />

      <div className="container hero__layout">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span aria-hidden="true" className="hero__dash" />
            Kanuru · Andhra Pradesh
          </p>
          <h1 className="hero__title">
            {business.name}
            <span className="hero__subtitle">{business.category}</span>
          </h1>
          <p className="hero__tagline">{business.tagline}</p>
          <p className="hero__text">{business.heroText}</p>

          <div className="hero__actions">
            <ButtonLink href={whatsappUrl()} external variant="gold" icon={<CalendarCheck size={19} />}>
              Book Appointment
            </ButtonLink>
            <ButtonLink href={telUrl} variant="outline" icon={<Phone size={18} />}>
              Call Now
            </ButtonLink>
          </div>
        </div>

        <aside className="hero__card" aria-label="Prices and opening hours">
          <p className="hero__card-title">At a glance</p>
          <ul className="hero__card-list">
            {pricedServices.map((s) => (
              <li key={s.id}>
                <span>{s.name}</span>
                <span className="hero__card-dots" aria-hidden="true" />
                <strong>{formatPrice(s.price!)}</strong>
              </li>
            ))}
          </ul>
          <p className="hero__card-meta">
            <Clock size={16} aria-hidden="true" /> {business.openingHours}
          </p>
          <p className="hero__card-meta">
            <MapPin size={16} aria-hidden="true" /> Kanuru - Autonagar Rd, Kanuru
          </p>
        </aside>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About Us">
        <ChevronDown size={22} />
      </a>
    </section>
  );
}
