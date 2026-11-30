export type GalleryCategory =
  | 'All'
  | 'Figma Designs'
  | 'Posters'
  | 'Event Creatives'
  | 'Social Media Designs'
  | 'ISTE MBCET Design Work'
  | 'ID Card Designs'
  | 'Media & Photography';

export interface GalleryItem {
  id: string;
  slotCode: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  aspect: 'landscape' | 'portrait' | 'square';
  toolUsed: string;
  caption: string;
  replaceInstructions: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Figma Designs',
  'Posters',
  'Event Creatives',
  'Social Media Designs',
  'ISTE MBCET Design Work',
  'ID Card Designs',
  'Media & Photography',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-figma-01',
    slotCode: 'FIG-01',
    title: '[Placeholder: Figma UI & Layout Concept]',
    category: 'Figma Designs',
    aspect: 'landscape',
    toolUsed: 'Figma',
    caption: 'Replaceable slot for interface wireframes, component systems, or digital product mockups designed in Figma.',
    replaceInstructions: 'Replace with exported PNG/WebP from Figma in src/assets/ and link in src/data/gallery.ts.',
  },
  {
    id: 'gal-poster-01',
    slotCode: 'PST-01',
    title: '[Placeholder: Event & Technical Poster]',
    category: 'Posters',
    aspect: 'portrait',
    toolUsed: 'Figma / Graphic Suite',
    caption: 'Replaceable slot for technical symposium, workshop, or campus initiative poster artwork.',
    replaceInstructions: 'Add poster artwork file and update title/caption in src/data/gallery.ts.',
  },
  {
    id: 'gal-event-01',
    slotCode: 'EVT-01',
    title: '[Placeholder: Convention & Event Creative]',
    category: 'Event Creatives',
    aspect: 'square',
    toolUsed: 'Visual Design',
    caption: 'Replaceable slot for banners, stage backdrops, announcements, or convention branding creatives.',
    replaceInstructions: 'Add event creative image and update metadata in src/data/gallery.ts.',
  },
  {
    id: 'gal-social-01',
    slotCode: 'SOC-01',
    title: '[Placeholder: Social Media Carousel / Post]',
    category: 'Social Media Designs',
    aspect: 'square',
    toolUsed: 'Figma',
    caption: 'Replaceable slot for Instagram/LinkedIn campaign graphics, speaker reveals, or announcement cards.',
    replaceInstructions: 'Add social creative image and update caption in src/data/gallery.ts.',
  },
  {
    id: 'gal-iste-01',
    slotCode: 'ISTE-01',
    title: '[Placeholder: ISTE MBCET Design Work]',
    category: 'ISTE MBCET Design Work',
    aspect: 'landscape',
    toolUsed: 'Figma / Chapter Branding',
    caption: 'Replaceable slot for official ISTE Student Chapter MBCET & NEXORA’26 design collateral.',
    replaceInstructions: 'Add ISTE MBCET design asset and update caption in src/data/gallery.ts.',
  },
  {
    id: 'gal-id-01',
    slotCode: 'IDC-01',
    title: '[Placeholder: Event & Delegate ID Card Design]',
    category: 'ID Card Designs',
    aspect: 'portrait',
    toolUsed: 'Figma',
    caption: 'Replaceable slot for volunteer badges, delegate passes, and organizational ID card templates.',
    replaceInstructions: 'Add ID card mockup/export and update metadata in src/data/gallery.ts.',
  },
  {
    id: 'gal-media-01',
    slotCode: 'MED-01',
    title: '[Placeholder: NSS & Campus Media Photography]',
    category: 'Media & Photography',
    aspect: 'landscape',
    toolUsed: 'Media & Photography',
    caption: 'Replaceable slot for NSS MBCET event coverage, campus photography, and media team highlights.',
    replaceInstructions: 'Add high-resolution photograph and credit details in src/data/gallery.ts.',
  },
];
