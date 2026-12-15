import { Fragment } from 'react';
import { business } from '../config/business';
import { services } from '../config/services';
import './Marquee.css';

const tickerIds = ['hair-cut', 'shaving', 'beard-trimming', 'facial', 'd-tan', 'face-cleanup', 'hair-colour', 'hair-spa', 'head-massage'];
const items = [
  ...services.filter((s) => tickerIds.includes(s.id)).map((s) => s.name),
  business.category,
  business.tagline,
];

/** Slow-moving gold ribbon of services — decorative, hidden from screen readers. */
export function Marquee() {
  const row = (
    <div className="marquee__row">
      {items.map((t) => (
        <Fragment key={t}>
          <span>{t}</span>
          <span className="marquee__star">✦</span>
        </Fragment>
      ))}
    </div>
  );
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}
