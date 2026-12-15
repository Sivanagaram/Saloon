/**
 * Business details for STYLE ME.
 * Edit this file to change contact details, hours or the About text.
 * Everything on the site reads from here — do not hard-code these values elsewhere.
 */

export interface BusinessInfo {
  name: string;
  category: string;
  tagline: string;
  heroText: string;
  /** Digits only, as shown to customers. */
  phoneDisplay: string;
  /** International format without "+", used for wa.me and tel: links. */
  phoneInternational: string;
  address: string;
  openingHours: string;
  whatsappMessage: string;
  /**
   * About Us paragraphs. Replace with the owner's own introduction when provided.
   * Keep it factual: no invented history, years of experience or awards.
   */
  about: string[];
}

export const business: BusinessInfo = {
  name: 'STYLE ME',
  category: "Men's Beauty Parlour",
  tagline: 'Your Style. Your Confidence.',
  heroText:
    'Sharp cuts, clean shaves, well-kept beards and fresh skin — right here on Kanuru - Autonagar Road. Walk in or book your slot on WhatsApp.',
  phoneDisplay: '7207444131',
  phoneInternational: '917207444131',
  address: 'FMXP+WQP, Kanuru - Autonagar Rd, Kanuru, Andhra Pradesh 520007',
  openingHours: '8:00 AM – 10:00 PM',
  whatsappMessage:
    'Hello STYLE ME, I would like to enquire about your services and book an appointment.',
  about: [
    "STYLE ME is a men's beauty parlour in Kanuru, on Kanuru - Autonagar Road. We offer hair cuts, shaving, beard trimming, facials, D-Tan and other skin and hair care for men who want to look and feel their best.",
    'Message us on WhatsApp to book an appointment, or call us during opening hours from 8:00 AM to 10:00 PM.',
  ],
};
