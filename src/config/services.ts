/**
 * Services and prices. Edit this list to add, remove or re-price services.
 *
 * Rules:
 * - `price` is in rupees. Use `null` when the price is not confirmed — never 0 or a guess.
 * - Services with `price: null` show an "Ask on WhatsApp" link instead of a price.
 * - Set `showContactForPriceLabel` to true only once the owner approves the wording
 *   "Contact for Price" being shown on the website.
 * - `featured: true` services get a large photo card (keep this to 3).
 */

export type ServiceIcon = 'haircut' | 'shave' | 'beard';

export type ServiceCategory = 'hair-beard' | 'skin' | 'hair-care';

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number | null;
  category: ServiceCategory;
  featured?: boolean;
  /** Only needed for featured cards. */
  icon?: ServiceIcon;
}

export interface CategoryInfo {
  id: ServiceCategory;
  title: string;
  subtitle: string;
}

export const showContactForPriceLabel = false;

export const categories: CategoryInfo[] = [
  { id: 'hair-beard', title: 'Hair & Beard', subtitle: 'Cuts, shaves and beard work' },
  { id: 'skin', title: 'Skin & Face Care', subtitle: 'Facials, D-Tan and face treatments' },
  { id: 'hair-care', title: 'Hair Care & Relaxation', subtitle: 'Colour, spa and massage' },
];

export const services: Service[] = [
  // Hair & Beard
  {
    id: 'hair-cut',
    name: 'Hair Cut',
    description: 'A neat, well-finished cut styled to suit you.',
    price: 120,
    category: 'hair-beard',
    featured: true,
    icon: 'haircut',
  },
  {
    id: 'shaving',
    name: 'Shaving',
    description: 'A smooth, clean shave.',
    price: 50,
    category: 'hair-beard',
    featured: true,
    icon: 'shave',
  },
  {
    id: 'beard-trimming',
    name: 'Beard Trimming',
    description: 'Beard shaped and trimmed to a tidy line.',
    price: null,
    category: 'hair-beard',
    featured: true,
    icon: 'beard',
  },
  {
    id: 'hair-styling',
    name: 'Hair Styling',
    description: 'Wash, blow-dry and setting for a finished look.',
    price: null,
    category: 'hair-beard',
  },

  // Skin & Face Care
  {
    id: 'facial',
    name: 'Facial',
    description: 'Cleansing, massage and a face pack for fresh-looking skin.',
    price: null,
    category: 'skin',
  },
  {
    id: 'd-tan',
    name: 'D-Tan',
    description: 'Tan-removal treatment for the face.',
    price: null,
    category: 'skin',
  },
  {
    id: 'face-cleanup',
    name: 'Face Cleanup',
    description: 'A quick cleanse and scrub — lighter than a full facial.',
    price: null,
    category: 'skin',
  },
  {
    id: 'face-pack',
    name: 'Face Pack / Masks',
    description: 'A choice of face packs and cream masks for your skin.',
    price: null,
    category: 'skin',
  },
  {
    id: 'bleach',
    name: 'Face Bleach',
    description: 'Face bleach for a more even-looking skin tone.',
    price: null,
    category: 'skin',
  },
  {
    id: 'face-massage',
    name: 'Face Massage',
    description: 'A relaxing face massage with creams.',
    price: null,
    category: 'skin',
  },

  // Hair Care & Relaxation
  {
    id: 'hair-colour',
    name: 'Hair Colour',
    description: 'Hair colouring, including covering greys.',
    price: null,
    category: 'hair-care',
  },
  {
    id: 'hair-spa',
    name: 'Hair Spa',
    description: 'A nourishing treatment for your hair and scalp.',
    price: null,
    category: 'hair-care',
  },
  {
    id: 'head-massage',
    name: 'Head Massage',
    description: 'A relaxing head massage with oil.',
    price: null,
    category: 'hair-care',
  },
];

export const featuredServices = services.filter((s) => s.featured);

export const servicesIn = (category: ServiceCategory) => services.filter((s) => s.category === category);

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}
