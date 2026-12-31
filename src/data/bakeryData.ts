import { MenuItem, ProductReview, StoreReview } from '../types';

export const STORE_INFO = {
  name: 'Hearth & Grain',
  founder: 'Maren Solberg',
  tagline:
    'Naturally leavened sourdough loaves and laminated pastries, stone-milled locally and baked every morning before sunrise.',
  hoursShort: 'Open Wed–Sun, 7am–2pm (or until sold out)',
  hoursDetail: 'Wednesday – Sunday · 7:00 AM – 2:00 PM (or until sold out)',
  closedDays: 'Monday & Tuesday · Dough fermentation & grain milling',
  addressLine: '418 NE Alder St, Portland, OR 97214',
  neighborhood: 'Buckman / Central Eastside, Portland',
  phone: '(503) 555-0148',
  email: 'hello@hearthandgrain.example',
  instagram: '@hearthandgrainpdx',
  coordinates: {
    lat: 45.5189,
    lng: -122.6615,
  },
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=45.5189,-122.6615',
  pickupNote:
    '20-minute loading zone directly out front on NE Alder St, covered bike racks by the side door, and an express shelf inside for weekend pre-orders.',
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'country-sourdough',
    name: 'House Country Sourdough',
    price: 9.5,
    description:
      'Our flagship 36-hour cold-fermented boule. Blistered mahogany crust, open custard-like crumb, and gentle lactic tang from stone-milled Oregon wheat.',
    category: 'Breads',
    tags: ['Sourdough', 'Vegan'],
    image: '/images/products/house-country-sourdough.webp',
  },
  {
    id: 'sesame-spelt-batard',
    name: 'Toasted Sesame & Spelt Batard',
    price: 10.5,
    description:
      'Whole-grain spelt folded into high-hydration sourdough and rolled in golden and black sesame seeds for a nutty, fragrant crust.',
    category: 'Breads',
    tags: ['Sourdough', 'Vegan'],
    image: '/images/products/toasted-sesame-spelt-batard.webp',
  },
  {
    id: 'danish-seeded-rye',
    name: 'Danish Seeded Rye (Rugbrød)',
    price: 11.0,
    description:
      'Dense, deeply malty dark rye packed with sunflower, flax, and pumpkin seeds. Thinly sliced for open-faced breakfasts and cheese boards.',
    category: 'Breads',
    tags: ['Sourdough', 'Vegan'],
    image: '/images/products/danish-seeded-rye.webp',
  },
  {
    id: 'rosemary-focaccia',
    name: 'Rosemary & Flaky Sea Salt Focaccia',
    price: 8.5,
    description:
      'Naturally leavened olive-oil slab baked crisp on the bottom and pillowy inside, finished with garden rosemary and Jacobsen flaky sea salt.',
    category: 'Breads',
    tags: ['Sourdough', 'Vegan'],
    soldOut: true,
    image: '/images/products/rosemary-sea-salt-focaccia.webp',
  },
  {
    id: 'garlic-cheddar-boule',
    name: 'Roasted Garlic & Aged Cheddar Boule',
    price: 12.0,
    description:
      'Sweet confit garlic cloves and sharp 18-month aged white cheddar folded into our country dough—melts into crisp, savory lace on the crust.',
    category: 'Breads',
    tags: ['Sourdough', 'Weekend Only'],
    weekendSpecial: true,
    image: '/images/products/roasted-garlic-aged-cheddar-boule.webp',
  },
  {
    id: 'butter-croissant',
    name: 'Cultured Butter Croissant',
    price: 5.25,
    description:
      'Three-day laminated dough with pasture-raised cultured butter. Shattering honeycomb layers with a tender, rich interior.',
    category: 'Pastries',
    tags: ['Pastry'],
    image: '/images/products/cultured-butter-croissant.webp',
  },
  {
    id: 'cardamom-bun',
    name: 'Swedish Cardamom Bun',
    price: 5.5,
    description:
      'Hand-twisted brioche layered with freshly mortar-crushed green cardamom, brown sugar, and butter, finished with pearl sugar.',
    category: 'Pastries',
    tags: ['Pastry'],
    image: '/images/products/swedish-cardamom-bun.webp',
  },
  {
    id: 'pain-au-chocolat',
    name: 'Dark Chocolate Pain au Chocolat',
    price: 5.75,
    description:
      'Flaky sourdough-leavened croissant pastry wrapped around two batons of 70% single-origin dark chocolate.',
    category: 'Pastries',
    tags: ['Pastry'],
    soldOut: true,
    image: '/images/products/dark-chocolate-pain-au-chocolat.webp',
  },
  {
    id: 'pear-hazelnut-galette',
    name: 'Brown Butter Pear & Hazelnut Galette',
    price: 6.5,
    description:
      'Willamette Valley Hood pears nestled over toasted hazelnut frangipane inside a flaky spelt-butter crust.',
    category: 'Pastries',
    tags: ['Pastry', 'Contains Nuts', 'Weekend Only'],
    weekendSpecial: true,
    image: '/images/products/brown-butter-pear-hazelnut-galette.webp',
  },
  {
    id: 'blood-orange-almond-cake',
    name: 'Olive Oil & Blood Orange Almond Cake',
    price: 5.5,
    description:
      'Tender plant-based almond-flour tea cake fragrant with cold-pressed olive oil and caramelized blood orange slices.',
    category: 'Pastries',
    tags: ['Pastry', 'Vegan', 'Contains Nuts', 'Weekend Only'],
    weekendSpecial: true,
    image: '/images/products/olive-oil-blood-orange-almond-cake.webp',
  },
];

export const INITIAL_PRODUCT_REVIEWS: ProductReview[] = [
  {
    id: 'pr-1',
    productId: 'country-sourdough',
    author: 'Hannah K.',
    rating: 5,
    comment: 'Best crust in Buckman. Stays tender for four days and makes unreal toast.',
    date: '2026-12-20',
  },
  {
    id: 'pr-2',
    productId: 'country-sourdough',
    author: 'Devon R.',
    rating: 5,
    comment: 'Balanced acidity, never overly sour. Worth pre-ordering so you do not miss out.',
    date: '2026-12-14',
  },
  {
    id: 'pr-3',
    productId: 'sesame-spelt-batard',
    author: 'Nora T.',
    rating: 5,
    comment: 'The toasted sesame aroma fills the kitchen when you slice it.',
    date: '2026-12-19',
  },
  {
    id: 'pr-4',
    productId: 'danish-seeded-rye',
    author: 'Soren L.',
    rating: 5,
    comment: 'Authentic rugbrød texture—dense, nutty, and keeps wonderfully all week.',
    date: '2026-12-12',
  },
  {
    id: 'pr-5',
    productId: 'rosemary-focaccia',
    author: 'Claire M.',
    rating: 5,
    comment: 'Crisp olive-oil bottom and super airy inside. Sells out fast for a reason.',
    date: '2026-12-18',
  },
  {
    id: 'pr-6',
    productId: 'garlic-cheddar-boule',
    author: 'Marcus P.',
    rating: 5,
    comment: 'Weekend staple for us. Those caramelized cheddar edges are dangerous.',
    date: '2026-12-21',
  },
  {
    id: 'pr-7',
    productId: 'butter-croissant',
    author: 'Elena V.',
    rating: 5,
    comment: 'Feather-light honeycomb interior without feeling greasy.',
    date: '2026-12-22',
  },
  {
    id: 'pr-8',
    productId: 'cardamom-bun',
    author: 'Jonas B.',
    rating: 5,
    comment: 'Freshly ground cardamom actually shines through—not just cinnamon pretending.',
    date: '2026-12-21',
  },
  {
    id: 'pr-9',
    productId: 'pain-au-chocolat',
    author: 'Priya S.',
    rating: 4,
    comment: 'Rich dark chocolate and crisp layers. Wish they made twice as many!',
    date: '2026-12-15',
  },
  {
    id: 'pr-10',
    productId: 'pear-hazelnut-galette',
    author: 'Tessa W.',
    rating: 5,
    comment: 'The spelt crust and hazelnut frangipane with ripe pear is pure autumn comfort.',
    date: '2026-12-20',
  },
  {
    id: 'pr-11',
    productId: 'blood-orange-almond-cake',
    author: 'Samira H.',
    rating: 5,
    comment: 'So moist you would never guess it is vegan. Bright citrus finish.',
    date: '2026-12-19',
  },
];

export const INITIAL_STORE_REVIEWS: StoreReview[] = [
  {
    id: 'sr-1',
    author: 'Rachel Lindqvist',
    rating: 5,
    comment:
      'Followed Maren from her commissary pop-up days—walking into the new storefront and grabbing a pre-ordered Country Sourdough off the shelf at 10am without stress is a dream.',
    date: '2026-12-27',
    highlights: ['Crust & Crumb', 'Quick Pickup'],
  },
  {
    id: 'sr-2',
    author: 'Owen Takahashi',
    rating: 5,
    comment:
      'The Swedish cardamom buns and cultured butter croissants rival anywhere in the city. Warm, unpretentious counter service and incredible smell on the block.',
    date: '2026-12-22',
    highlights: ['Pastries', 'Friendly Service', 'Warm Vibe'],
  },
  {
    id: 'sr-3',
    author: 'Camille Desrosiers',
    rating: 5,
    comment:
      'We serve Hearth & Grain sourdough at our espresso bar and our regulars ask about the bread every single morning. Consistent fermentation and gorgeous crust.',
    date: '2026-12-19',
    highlights: ['Crust & Crumb', 'Friendly Service'],
  },
  {
    id: 'sr-4',
    author: 'Benito Morales',
    rating: 5,
    comment:
      'Picked up the Saturday Roasted Garlic & Cheddar Boule and two pear galettes. Everything felt thoughtfully made, not rushed or overly sweet.',
    date: '2026-12-15',
    highlights: ['Crust & Crumb', 'Pastries'],
  },
  {
    id: 'sr-5',
    author: 'Leah Patel',
    rating: 4,
    comment:
      'Focaccia was already sold out by 11:30am on Sunday (learned my lesson—pre-ordering next time!), but the Sesame Spelt Batard was phenomenal.',
    date: '2026-12-13',
    highlights: ['Crust & Crumb', 'Warm Vibe'],
  },
  {
    id: 'sr-6',
    author: 'Graham Foster',
    rating: 5,
    comment:
      'Love that they offer a genuinely great vegan pastry option alongside classic butter viennoiserie. Clean mobile menu makes Friday night planning easy.',
    date: '2026-12-08',
    highlights: ['Pastries', 'Quick Pickup'],
  },
];

export const STORE_REVIEW_HIGHLIGHT_OPTIONS = [
  'Crust & Crumb',
  'Pastries',
  'Quick Pickup',
  'Friendly Service',
  'Warm Vibe',
];
