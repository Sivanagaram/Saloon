import { useState } from 'react';
import { business } from '../config/business';
import { categories, formatPrice, servicesIn, showContactForPriceLabel, type ServiceCategory } from '../config/services';
import { serviceEnquiryUrl, whatsappUrl } from '../utils/links';
import { WhatsAppIcon } from './icons';
import './ServiceMenu.css';

/** Full price list, grouped into tabs by category. */
export function ServiceMenu() {
  const [active, setActive] = useState<ServiceCategory>('skin');
  const items = servicesIn(active);
  const current = categories.find((c) => c.id === active)!;

  return (
    <div className="menu" id="service-menu">
      <div className="menu__head">
        <p className="menu__eyebrow">Full Service Menu</p>
        <div className="menu__tabs" role="tablist" aria-label="Service categories">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              id={`tab-${c.id}`}
              aria-selected={active === c.id}
              aria-controls="menu-panel"
              className={`menu__tab ${active === c.id ? 'menu__tab--active' : ''}`}
              onClick={() => setActive(c.id)}
            >
              {c.title}
            </button>
          ))}
        </div>
      </div>

      <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="menu__panel" key={active}>
        <p className="menu__subtitle">{current.subtitle}</p>
        <ul className="menu__list">
          {items.map((s) => (
            <li key={s.id} className="menu__item">
              <div className="menu__text">
                <div className="menu__line">
                  <h4 className="menu__name">{s.name}</h4>
                  {(s.price !== null || showContactForPriceLabel) && <span className="menu__dots" aria-hidden="true" />}
                  {s.price !== null ? (
                    <span className="menu__price">
                      <span className="sr-only">Price: </span>
                      {formatPrice(s.price)}
                    </span>
                  ) : (
                    showContactForPriceLabel && <span className="menu__price menu__price--ask">Contact for Price</span>
                  )}
                </div>
                <p className="menu__desc">{s.description}</p>
              </div>
              <a
                className="menu__ask"
                href={
                  s.price !== null
                    ? whatsappUrl(`Hello ${business.name}, I would like to book a ${s.name} appointment.`)
                    : serviceEnquiryUrl(s.name)
                }
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.price !== null ? `Book ${s.name} on WhatsApp` : `Ask about ${s.name} on WhatsApp`}
              >
                <WhatsAppIcon size={16} />
                <span>{s.price !== null ? 'Book' : 'Ask'}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
