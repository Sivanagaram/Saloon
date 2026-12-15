/**
 * Business details. Currently DUMMY placeholder data — replace with real details when ready.
 * Edit this file to change contact details, hours or the About text.
 * Everything on the site reads from here — do not hard-code these values elsewhere.
 */

export interface BusinessInfo {
  name: string;
  /** Two-letter mark used in the logo badge. */
  monogram: string;
  category: string;
  tagline: string;
  heroText: string;
  /** Digits only, as shown to customers. */
  phoneDisplay: string;
  /** International format without "+", used for wa.me and tel: links. */
  phoneInternational: string;
  address: string;
  /** Short street + area, shown in compact places. */
  street: string;
  /** Small eyebrow text above the hero heading. */
  locality: string;
  openingHours: string;
  whatsappMessage: string;
  /**
   * About Us paragraphs. Replace with the owner's own introduction when provided.
   * Keep it factual: no invented history, years of experience or awards.
   */
  about: string[];
}

export const business: BusinessInfo = {
  name: 'URBAN EDGE',
  monogram: 'UE',
  category: "Men's Beauty Parlour",
  tagline: 'Your Style. Your Confidence.',
  heroText:
    'Sharp cuts, clean shaves, well-kept beards and fresh skin — right here on Main Road, Green Park Colony. Walk in or book your slot on WhatsApp.',
  phoneDisplay: '9876543210',
  phoneInternational: '919876543210',
  address: '12, Main Road, Green Park Colony, Hyderabad, Telangana 500001',
  street: 'Main Road, Green Park Colony',
  locality: 'Green Park · Hyderabad',
  openingHours: '8:00 AM – 10:00 PM',
  whatsappMessage:
    'Hello URBAN EDGE, I would like to enquire about your services and book an appointment.',
  about: [
    "URBAN EDGE is a men's beauty parlour on Main Road, Green Park Colony, Hyderabad. We offer hair cuts, shaving, beard trimming, facials, D-Tan and other skin and hair care for men who want to look and feel their best.",
    'Message us on WhatsApp to book an appointment, or call us during opening hours from 8:00 AM to 10:00 PM.',
  ],
};
