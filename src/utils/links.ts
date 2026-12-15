import { business } from '../config/business';

export const whatsappUrl = (message: string = business.whatsappMessage): string =>
  `https://wa.me/${business.phoneInternational}?text=${encodeURIComponent(message)}`;

export const telUrl = `tel:+${business.phoneInternational}`;

export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  business.address,
)}`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`;

export const serviceEnquiryUrl = (serviceName: string): string =>
  whatsappUrl(`Hello ${business.name}, I would like to know the price of ${serviceName} and book an appointment.`);
