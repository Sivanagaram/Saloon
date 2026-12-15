import { CalendarCheck, Clock, MapPin, Scissors } from 'lucide-react';
import { business } from '../config/business';
import { aboutPhotoFile, photoUrl } from '../config/gallery';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import './About.css';

export function About() {
  const photo = photoUrl(aboutPhotoFile);

  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <Reveal className="about__media">
          {photo ? (
            <img
              src={photo}
              alt={`${business.name} ${business.category} shop front, Kanuru`}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="about__placeholder" aria-hidden="true">
              <span className="about__monogram">SM</span>
              <span className="about__ph-name">{business.name}</span>
              <span className="about__ph-cat">{business.category}</span>
              <Scissors size={26} strokeWidth={1.3} className="about__ph-icon" />
            </div>
          )}
          <span className="about__frame" aria-hidden="true" />
        </Reveal>

        <Reveal className="about__body">
          <SectionHeading eyebrow="About Us" title={`Welcome to ${business.name}`} align="left" />
          {business.about.map((p) => (
            <p key={p.slice(0, 24)} className="about__para">
              {p}
            </p>
          ))}

          <ul className="about__points">
            <li>
              <MapPin size={20} aria-hidden="true" />
              <span>Kanuru - Autonagar Rd, Kanuru</span>
            </li>
            <li>
              <Clock size={20} aria-hidden="true" />
              <span>{business.openingHours}</span>
            </li>
            <li>
              <CalendarCheck size={20} aria-hidden="true" />
              <span>Appointments on WhatsApp</span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
