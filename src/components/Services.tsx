import { ArrowUpRight, Scissors } from 'lucide-react';
import type { ReactNode } from 'react';
import { business } from '../config/business';
import { featuredServices, formatPrice, showContactForPriceLabel, type ServiceIcon } from '../config/services';
import { serviceImages } from '../config/stock';
import { serviceEnquiryUrl, whatsappUrl } from '../utils/links';
import { BeardIcon, RazorIcon, WhatsAppIcon } from './icons';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { ServiceMenu } from './ServiceMenu';
import './Services.css';

const icons: Record<ServiceIcon, ReactNode> = {
  haircut: <Scissors size={22} strokeWidth={1.6} />,
  shave: <RazorIcon size={22} />,
  beard: <BeardIcon size={22} />,
};

export function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <SectionHeading
          eyebrow="Services & Pricing"
          title="Grooming & Skin Care"
          intro="Hair, beard and skin care for men. Book any service on WhatsApp."
          tone="dark"
        />

        <ul className="services__grid">
          {featuredServices.map((s, i) => {
            const hasPrice = s.price !== null;
            const href = hasPrice
              ? whatsappUrl(`Hello ${business.name}, I would like to book a ${s.name} appointment.`)
              : serviceEnquiryUrl(s.name);
            return (
              <li key={s.id}>
                <Reveal className="service-card" delay={i * 110}>
                  <div className="service-card__media">
                    <img src={serviceImages[s.icon ?? 'haircut']} alt="" loading="lazy" decoding="async" width={800} height={600} />
                    <span className="service-card__num" aria-hidden="true">
                      0{i + 1}
                    </span>
                    {hasPrice && (
                      <span className="service-card__badge">
                        <span className="sr-only">Price: </span>
                        {formatPrice(s.price!)}
                      </span>
                    )}
                    {!hasPrice && showContactForPriceLabel && (
                      <span className="service-card__badge service-card__badge--ask">Contact for Price</span>
                    )}
                  </div>

                  <div className="service-card__body">
                    <span className="service-card__icon" aria-hidden="true">
                      {icons[s.icon ?? 'haircut']}
                    </span>
                    <h3 className="service-card__name">{s.name}</h3>
                    <p className="service-card__desc">{s.description}</p>

                    <a
                      className={`service-card__cta ${hasPrice ? '' : 'service-card__cta--ask'}`}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {hasPrice ? (
                        <>
                          Book {s.name} <ArrowUpRight size={17} aria-hidden="true" />
                        </>
                      ) : (
                        <>
                          <WhatsAppIcon size={17} /> Ask on WhatsApp
                        </>
                      )}
                    </a>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <ServiceMenu />
      </div>
    </section>
  );
}
