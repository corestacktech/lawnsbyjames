// ─────────────────────────────────────────────────────────────
//  All business details live here. Edit this file to update the site.
// ─────────────────────────────────────────────────────────────

export const business = {
  name: 'James Lawn & Garden',
  phone: '0400 000 000', // TODO: real number
  phoneHref: 'tel:+61400000000', // TODO: real number in +61 format
  email: 'hello@jameslawnandgarden.com.au', // TODO
  abn: '00 000 000 000', // TODO
  baseSuburb: 'Hoxton Park',
  region: 'South West Sydney',
  state: 'NSW',
  postcode: '2171',
};

export const services = [
  {
    title: 'Mow, edge & blow',
    text: 'The full tidy: cut, crisp edges, whipper-snipped borders and paths blown clean.',
    image: 'after',
  },
  {
    title: 'Fertilise & weed control',
    text: 'Seasonal feeds and treatments for bindii, clover and onion weed.',
    icon: 'leaf',
  },
  {
    title: 'Hedges & shrubs',
    text: 'Clean, shaped hedges and trimmed shrubs, with every cutting removed.',
    image: 'hedge',
  },
  {
    title: 'End-of-lease cleanups',
    text: 'Inspection-ready yards for tenants, landlords and property managers.',
    icon: 'house',
  },
  {
    title: 'Green waste removal',
    text: 'Trailer-load pickups for branches, clippings and garden rubbish.',
    icon: 'trailer',
  },
] as const;

// Prices are per visit. Leave as null to show "Quote".
export const plans = [
  {
    name: 'Courtyard',
    price: null as number | null, // TODO e.g. 45
    blurb: ['New-estate and townhouse lawns', 'Mow, edge, snip & blow', 'Clippings removed'],
    featured: false,
  },
  {
    name: 'Suburban',
    price: null as number | null, // TODO
    blurb: ['Front and back yards on a standard block', 'Everything in Courtyard', 'Quick hedge tidy included'],
    featured: true,
  },
  {
    name: 'Large block',
    price: null as number | null,
    blurb: ['Austral, Leppington and acreage blocks', 'Ride-on or wide-deck cut', 'Priced on site'],
    featured: false,
  },
];

// Each suburb gets its own page at /lawn-mowing-<slug>
export const suburbs = [
  { name: 'Hoxton Park', slug: 'hoxton-park', postcode: '2171', note: 'our home base, so you get first pick of days' },
  { name: 'Prestons', slug: 'prestons', postcode: '2170', note: 'from the new estates to the established streets' },
  { name: 'Carnes Hill', slug: 'carnes-hill', postcode: '2171', note: 'right next door to our base' },
  { name: 'Edmondson Park', slug: 'edmondson-park', postcode: '2174', note: 'perfect for small new-estate lawns' },
  { name: 'Austral', slug: 'austral', postcode: '2179', note: 'including larger and acreage blocks' },
  { name: 'Leppington', slug: 'leppington', postcode: '2179', note: 'new estates and bigger blocks alike' },
  { name: 'Liverpool', slug: 'liverpool', postcode: '2170', note: 'houses, townhouses and rentals' },
];

// Real reviews only. Leave the array empty to hide the section.
export const reviews: { quote: string; name: string; suburb: string }[] = [
  // { quote: '…', name: 'Sarah', suburb: 'Prestons' },
];

export const faqs = [
  { q: 'Do I need to be home?', a: "No. Leave the side gate unlocked and we'll text you a photo when we're done." },
  { q: 'What if it rains on my day?', a: "We move you to the next dry day and let you know by text." },
  { q: 'Do you take the clippings?', a: 'Yes, every visit, unless you would like them for your compost.' },
  { q: 'Is there a lock-in contract?', a: 'No. Pause or cancel your round any time.' },
];
