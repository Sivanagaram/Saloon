import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { business } from '../config/business';
import { navLinks } from '../config/navigation';
import { telUrl, whatsappUrl } from '../utils/links';
import { ButtonLink } from './Button';
import { WhatsAppIcon } from './icons';
import './Header.css';

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1120 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`header ${scrolled || open ? 'header--solid' : ''} ${open ? 'header--open' : ''}`}>
      <div className="container header__inner">
        <a href="#home" className="brand" onClick={close} aria-label={`${business.name} – home`}>
          <span className="brand__mark" aria-hidden="true">{business.monogram}</span>
          <span className="brand__text">
            <span className="brand__name">{business.name}</span>
            <span className="brand__sub">{business.category}</span>
          </span>
        </a>

        <nav className="nav" aria-label="Main">
          <ul className="nav__list">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a className="nav__link" href={l.href}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a className="header__call" href={telUrl} aria-label={`Call ${business.phoneDisplay}`}>
            <Phone size={18} />
          </a>
          <ButtonLink
            href={whatsappUrl()}
            external
            variant="whatsapp"
            size="sm"
            icon={<WhatsAppIcon size={18} />}
            className="header__wa"
            aria-label="Book an appointment on WhatsApp"
          >
            <span className="header__wa-long">WhatsApp Booking</span>
            <span className="header__wa-short">Book</span>
          </ButtonLink>
          <button
            type="button"
            className="header__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${open ? 'mobile-menu--open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">
          <ul className="mobile-menu__list">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={close}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__cta">
          <ButtonLink href={whatsappUrl()} external variant="whatsapp" icon={<WhatsAppIcon size={20} />} onClick={close}>
            Book on WhatsApp
          </ButtonLink>
          <ButtonLink href={telUrl} variant="outline" icon={<Phone size={18} />} onClick={close}>
            Call {business.phoneDisplay}
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
