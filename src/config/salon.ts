export interface SalonContactConfig {
  /** Full street address displayed in Contact and Footer sections. Leave empty until confirmed. */
  address: string;
  /** Public salon contact phone number (e.g. "+91 98765 43210"). Leave empty until confirmed. */
  phoneDisplay: string;
  /** Dialable phone digits for tel: links (optional). */
  phoneHref: string;
  /** WhatsApp Business number with country code, digits only (e.g. "919876543210"). Leave empty until confirmed. */
  whatsappNumber: string;
  /** Public salon email address. Leave empty until confirmed. */
  email: string;
  /** Opening hours lines. Leave empty until confirmed by the business. */
  openingHours: { days: string; hours: string }[];
  /** Official Instagram profile URL (https://instagram.com/...). Leave empty until confirmed. */
  instagramUrl: string;
  /** Instagram handle label (e.g. "@walkinunisexsalon"). */
  instagramHandle: string;
  /** Search query or exact street address used for the Google Maps embed & directions link. */
  googleMapsQuery: string;
  /** Direct Google Maps share link (optional override). */
  googleMapsUrl: string;
}

export type ServiceCategoryKey = 'hair' | 'beauty' | 'grooming' | 'other';

export interface SalonServiceItem {
  id: string;
  name: string;
  category: ServiceCategoryKey;
  description: string;
  /** Set to false to hide any service not currently offered by the salon. */
  enabled: boolean;
  /** Optional photo path (falls back gracefully to a styled studio card if omitted). */
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
}

export interface ServiceCategoryMeta {
  key: ServiceCategoryKey;
  label: string;
  index: string;
  summary: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Interiors' | 'Hair' | 'Beauty' | 'Grooming';
  caption: string;
  image?: string;
  alt: string;
  /** Allows curated architectural framing across cohesive high-resolution photographs. */
  imageClassName?: string;
  featuredSpan?: boolean;
  /** Optional studio plate fallback text when no photograph is attached. */
  plateSubtitle?: string;
}

export interface WhyChooseUsItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export const SALON_IMAGES = {
  heroInterior: '/src/assets/images/hero_salon_interior_1797928553610.jpg',
  aboutLounge: '/src/assets/images/about_salon_lounge_1797928552610.jpg',
  hairStyling: '/src/assets/images/service_hair_styling_1797928552714.jpg',
  hairTreatment: '/src/assets/images/service_hair_treatment_1797928553540.jpg',
  beautyFacial: '/src/assets/images/service_beauty_facial_1797928555597.jpg',
} as const;

export const SALON_BRAND = {
  name: 'WALK IN UNISEX SALON',
  shortName: 'Walk In',
  heroHeadline: 'Your Style. Your Confidence. Our Expertise.',
  heroSubtitle: 'Experience professional beauty, hair and grooming services for everyone.',
  aboutHeading: 'A calm space built around personal style and attentive care.',
  aboutParagraphs: [
    'Walk In Unisex Salon brings hair styling, skin care, beauty services, and classic grooming together under one roof. Whether you arrive for a quick refresh or a dedicated treatment session, every visit begins with listening closely to what suits you best.',
    'Our interior pairs warm tones, calm lighting, and unhurried seating so women and men alike feel comfortable from reception to the styling chair.',
  ],
  copyrightYear: new Date().getFullYear(),
};

/**
 * Edit this object with the business owner's confirmed real-world details.
 * Empty fields are displayed transparently as awaiting business confirmation — never fabricated.
 */
export const SALON_CONTACT: SalonContactConfig = {
  address: '',
  phoneDisplay: '',
  phoneHref: '',
  whatsappNumber: '',
  email: '',
  openingHours: [],
  instagramUrl: '',
  instagramHandle: '',
  googleMapsQuery: '',
  googleMapsUrl: '',
};

export const SERVICE_CATEGORIES: ServiceCategoryMeta[] = [
  {
    key: 'hair',
    label: 'Hair Services',
    index: '01',
    summary: 'Precision cutting, colour, restorative spa care, and smooth finishing.',
  },
  {
    key: 'beauty',
    label: 'Beauty Services',
    index: '02',
    summary: 'Gentle facial care, skin refresh routines, and clean finishing touches.',
  },
  {
    key: 'grooming',
    label: 'Grooming',
    index: '03',
    summary: 'Sharp beard shaping, classic shaving, and tailored men’s grooming.',
  },
  {
    key: 'other',
    label: 'Other Services',
    index: '04',
    summary: 'Hand and foot care alongside special-occasion and bridal styling.',
  },
];

/**
 * Single editable list of salon services.
 * Toggle `enabled: false` to hide any service that is not confirmed by the business.
 */
export const SALON_SERVICES: SalonServiceItem[] = [
  // HAIR SERVICES
  {
    id: 'haircut-styling',
    name: 'Haircut & Styling',
    category: 'hair',
    description: 'Tailored cuts, blow-dry shaping, and everyday or occasion styling for women and men.',
    enabled: true,
    image: SALON_IMAGES.hairStyling,
    imageAlt: 'Hairstylist finishing a sleek blowout on a client seated in a charcoal salon chair',
    imagePosition: 'object-top',
  },
  {
    id: 'hair-spa',
    name: 'Hair Spa',
    category: 'hair',
    description: 'Relaxing scalp and conditioning care designed to refresh tired, dry, or stressed hair.',
    enabled: true,
    image: SALON_IMAGES.hairTreatment,
    imageAlt: 'Hair spa treatment tray with glass bottles, wooden comb, and cream towels',
    imagePosition: 'object-center',
  },
  {
    id: 'hair-colouring',
    name: 'Hair Colouring',
    category: 'hair',
    description: 'Full colour, root touch-ups, and dimensional tones mixed to complement your look.',
    enabled: true,
    image: SALON_IMAGES.hairStyling,
    imageAlt: 'Warm brunette dimensional hair colouring under soft salon lighting',
    imagePosition: 'object-[55%_25%]',
  },
  {
    id: 'hair-straightening',
    name: 'Hair Straightening',
    category: 'hair',
    description: 'Smooth, straight finishing services for sleek manageability and clean lines.',
    enabled: true,
    image: SALON_IMAGES.heroInterior,
    imageAlt: 'Arched brass mirrors and dark styling chairs inside Walk In Unisex Salon',
    imagePosition: 'object-[75%_45%]',
  },
  {
    id: 'hair-smoothening',
    name: 'Hair Smoothening',
    category: 'hair',
    description: 'Frizz-reducing smoothing treatments aimed at softer texture and easier daily styling.',
    enabled: true,
    image: SALON_IMAGES.hairTreatment,
    imageAlt: 'Salon treatment bowls and wooden comb prepared for hair smoothening',
    imagePosition: 'object-[25%_60%]',
  },
  {
    id: 'keratin-treatment',
    name: 'Keratin Treatment',
    category: 'hair',
    description: 'Smoothing keratin care to help tame humidity and improve overall hair feel.',
    enabled: true,
    image: SALON_IMAGES.hairTreatment,
    imageAlt: 'Warm amber apothecary bottles and folded towels for keratin care',
    imagePosition: 'object-[80%_45%]',
  },

  // BEAUTY SERVICES
  {
    id: 'facial',
    name: 'Facial',
    category: 'beauty',
    description: 'Calm, cleansing facial treatments tailored to refresh and comfort your skin.',
    enabled: true,
    image: SALON_IMAGES.beautyFacial,
    imageAlt: 'Private facial treatment suite draped in warm linen with brass trolley',
    imagePosition: 'object-center',
  },
  {
    id: 'cleanup',
    name: 'Cleanup',
    category: 'beauty',
    description: 'Quick deep-cleansing skin refresh ideal between full facial appointments.',
    enabled: true,
    image: SALON_IMAGES.beautyFacial,
    imageAlt: 'Clean porcelain bowls and skincare rollers prepared on a brass trolley',
    imagePosition: 'object-[78%_75%]',
  },
  {
    id: 'skin-care',
    name: 'Skin Care',
    category: 'beauty',
    description: 'Targeted grooming and care routines to help maintain clean, balanced skin.',
    enabled: true,
    image: SALON_IMAGES.aboutLounge,
    imageAlt: 'Apothecary skincare shelving in the warm nude salon lounge',
    imagePosition: 'object-[68%_35%]',
  },
  {
    id: 'waxing',
    name: 'Waxing',
    category: 'beauty',
    description: 'Hygienic waxing services performed in a private, comfortable treatment room.',
    enabled: true,
    image: SALON_IMAGES.beautyFacial,
    imageAlt: 'Serene private beauty room with natural light and crisp folded towels',
    imagePosition: 'object-[20%_55%]',
  },
  {
    id: 'threading',
    name: 'Threading',
    category: 'beauty',
    description: 'Precise brow shaping and facial threading for neat, natural contours.',
    enabled: true,
    image: SALON_IMAGES.aboutLounge,
    imageAlt: 'Sunlit salon waiting lounge and minimalist neutral styling area',
    imagePosition: 'object-[30%_40%]',
  },

  // GROOMING
  {
    id: 'beard-styling',
    name: 'Beard Styling',
    category: 'grooming',
    description: 'Clean beard shaping, trimming, and cheek and neckline detailing.',
    enabled: true,
  },
  {
    id: 'shaving',
    name: 'Shaving',
    category: 'grooming',
    description: 'Traditional close shave and soothing post-shave care for a crisp finish.',
    enabled: true,
  },
  {
    id: 'mens-grooming',
    name: "Men's Grooming",
    category: 'grooming',
    description: 'Combined hair, beard, and skin refreshes designed for effortless daily presentation.',
    enabled: true,
  },

  // OTHER SERVICES
  {
    id: 'manicure',
    name: 'Manicure',
    category: 'other',
    description: 'Nail shaping, cuticle tidying, and soothing hand care with a clean finish.',
    enabled: true,
  },
  {
    id: 'pedicure',
    name: 'Pedicure',
    category: 'other',
    description: 'Relaxing foot soak, exfoliation, and neat nail grooming for refreshed feet.',
    enabled: true,
  },
  {
    id: 'bridal-makeup',
    name: 'Bridal Makeup',
    category: 'other',
    description: 'Dedicated consultation and event makeup tailored to your outfit, lighting, and comfort.',
    enabled: true,
  },
];

export const ACTIVE_SERVICES = SALON_SERVICES.filter((service) => service.enabled);

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'main-floor',
    title: 'Main Styling Floor',
    category: 'Interiors',
    caption: 'Arched brushed brass mirrors, dark charcoal stone flooring, and warm diffused daylight.',
    image: SALON_IMAGES.heroInterior,
    alt: 'Main styling floor with arched champagne gold mirrors and matte black styling chairs',
    imageClassName: 'object-center',
    featuredSpan: true,
  },
  {
    id: 'blowout-finish',
    title: 'Sleek Blowout & Colour',
    category: 'Hair',
    caption: 'Dimensional brunette tones paired with a smooth, natural-movement finish.',
    image: SALON_IMAGES.hairStyling,
    alt: 'Stylist perfecting a glossy blowout and warm brunette colour finish',
    imageClassName: 'object-top',
  },
  {
    id: 'reception-lounge',
    title: 'Reception & Lounge',
    category: 'Interiors',
    caption: 'Curved travertine reception desk and calm seating for unhurried arrivals.',
    image: SALON_IMAGES.aboutLounge,
    alt: 'Curved travertine reception counter with bouclé lounge chairs and brass pendants',
    imageClassName: 'object-center',
  },
  {
    id: 'facial-suite',
    title: 'Private Treatment Suite',
    category: 'Beauty',
    caption: 'Quiet linen-draped room reserved for facials, cleanups, and skin care.',
    image: SALON_IMAGES.beautyFacial,
    alt: 'Quiet facial treatment room with warm linen bed and skincare trolley',
    imageClassName: 'object-center',
  },
  {
    id: 'hair-spa-ritual',
    title: 'Hair Spa & Smoothing Setup',
    category: 'Hair',
    caption: 'Warm towels, restorative oils, and calm prep stations for every hair ritual.',
    image: SALON_IMAGES.hairTreatment,
    alt: 'Amber bottles, wooden comb, ceramic mask bowl, and rolled cotton towels on travertine',
    imageClassName: 'object-center',
  },
  {
    id: 'styling-stations',
    title: 'Brass Mirror Detail',
    category: 'Grooming',
    caption: 'Sculptural matte charcoal chairs and crisp vertical sightlines built for precision cuts.',
    image: SALON_IMAGES.heroInterior,
    alt: 'Detailed framing of dark leather styling chairs alongside tall arched brass mirrors',
    imageClassName: 'object-[18%_62%] scale-125',
  },
  {
    id: 'skincare-trolley',
    title: 'Facial Care Tools',
    category: 'Beauty',
    caption: 'Thoughtfully arranged porcelain bowls and cooling rollers before every skin session.',
    image: SALON_IMAGES.beautyFacial,
    alt: 'Close view of porcelain bowls and facial rollers on a brushed brass salon trolley',
    imageClassName: 'object-[80%_80%] scale-125',
  },
  {
    id: 'apothecary-wall',
    title: 'Apothecary & Lounge Corner',
    category: 'Interiors',
    caption: 'Dark oak shelving lined with minimalist bottles beside sunlit seating.',
    image: SALON_IMAGES.aboutLounge,
    alt: 'Dark oak shelving with glass bottles and quiet seating corner inside the salon',
    imageClassName: 'object-[75%_38%] scale-125',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'professional-styling',
    index: '01',
    title: 'Professional Styling',
    description: 'Consistent cutting, colour, and grooming technique focused on clean shapes that hold up day to day.',
  },
  {
    id: 'personalized-attention',
    index: '02',
    title: 'Personalized Attention',
    description: 'Each appointment starts with a calm conversation about your preferences, routine, and comfort.',
  },
  {
    id: 'comfortable-environment',
    index: '03',
    title: 'Comfortable Environment',
    description: 'A welcoming unisex layout with warm lighting, tidy stations, and an unhurried pace.',
  },
  {
    id: 'quality-products',
    index: '04',
    title: 'Quality Products',
    description: 'Carefully selected hair, skin, and grooming essentials chosen for dependable day-to-day results.',
  },
  {
    id: 'under-one-roof',
    index: '05',
    title: 'Beauty & Grooming Under One Roof',
    description: 'Hair care, facials, beard styling, nail grooming, and bridal makeup all in one convenient visit.',
  },
];

export const PREFERRED_TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
];

export function buildWhatsAppUrl(message: string): string | null {
  const digits = SALON_CONTACT.whatsappNumber.replace(/\D/g, '');
  if (!digits || digits.length < 7) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function getGoogleMapsEmbedUrl(): string | null {
  const query = (SALON_CONTACT.googleMapsQuery || SALON_CONTACT.address).trim();
  if (!query) return null;
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
}

export function getGoogleMapsDirectionsUrl(): string | null {
  const direct = SALON_CONTACT.googleMapsUrl.trim();
  if (direct && isSafeHttpUrl(direct)) return direct;
  const query = (SALON_CONTACT.googleMapsQuery || SALON_CONTACT.address).trim();
  if (!query) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
