// ─────────────────────────────────────────────────────────────
//  All business details live here. Edit this file to update the site.
//  Every page (home, pricing, services, suburbs, booking) reads from it.
// ─────────────────────────────────────────────────────────────

export const business = {
  name: 'James Lawn & Garden',
  phone: '0405 273 736',
  phoneHref: 'tel:+61405273736',
  email: 'hello@lawnsbyjames.com.au', // make sure this mailbox exists
  abn: '', // add when available, e.g. '12 345 678 901' (hidden while empty)
  baseSuburb: 'Hoxton Park',
  region: 'South West Sydney',
  state: 'NSW',
  postcode: '2171',
  hours: 'Mon–Sat, 7am–5pm',
  // schema.org openingHours format
  openingHours: ['Mo-Sa 07:00-17:00'],
};

// What's included in every mow, whatever the plan
export const included = ['Mow', 'Edges trimmed', 'Whipper snipping', 'Paths blown clean', 'Clippings taken away'];

// ── Pricing (per visit, GST inclusive) ───────────────────────
export type Plan = {
  name: string;
  area: string;
  blurb: string;
  regular: number | null; // fortnightly / monthly round
  oneOff: number | null;
  from: boolean; // show "from"
  featured: boolean;
};

export const plans: Plan[] = [
  { name: 'Courtyard', area: 'up to ~100 m² of lawn', blurb: 'Townhouses and new-estate lots', regular: 55, oneOff: 70, from: false, featured: false },
  { name: 'Suburban', area: '~100–250 m² of lawn', blurb: 'Front and back yard on a standard block', regular: 75, oneOff: 95, from: false, featured: true },
  { name: 'Large block', area: '~250–500 m² of lawn', blurb: 'Bigger blocks, corner lots and long nature strips', regular: 110, oneOff: 140, from: true, featured: false },
];

export const acreage = { label: 'Acreage (500 m²+)', price: 'Quote, from $180' };

export const addOns = [
  { name: 'First cut / overgrown lawn', price: '+$40 (or $70/hr if very long)' },
  { name: 'Hedge trim (with a mow)', price: 'from $60' },
  { name: 'Garden bed weeding', price: '$70/hr' },
  { name: 'Fertilise & weed control', price: 'from $60 per treatment' },
  { name: 'Green waste trailer load', price: 'Quote' },
  { name: 'Minimum call-out', price: '$55' },
];

export const streetDeal = {
  enabled: true,
  headline: 'Your whole street, one round.',
  text: 'Get $5 off every visit when two or more neighbours on your street book with us.',
};

// ── Services (each gets a page at /services/<slug>) ──────────
export type Service = {
  slug: string;
  name: string;
  short: string;
  image?: 'after' | 'hedge' | 'mower' | 'before' | 'garden' | 'fertilise' | 'greenwaste' | 'rental';
  icon?: 'leaf' | 'house' | 'trailer' | 'flower';
  intro: string;
  includes: string[];
  price: string;
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: 'lawn-mowing',
    name: 'Lawn mowing',
    short: 'Mow, edge, whipper snip and blow, with clippings taken away every visit.',
    image: 'after',
    intro:
      'Regular fortnightly or monthly mowing on a set day, or a one-off cut before an inspection or party. Every visit includes edging, whipper snipping, a blow-down of paths and driveways, and the clippings taken away.',
    includes: ['Mowing at the right height for your grass type', 'Crisp edges along paths and driveways', 'Whipper snipping around fences, beds and nature strips', 'Paths and driveway blown clean', 'Clippings taken away', 'Photo of the finished lawn by text'],
    price: 'From $55 per visit on a regular round. One-off from $70.',
    faqs: [
      { q: 'How often should my lawn be mowed?', a: 'Fortnightly from October to April and monthly through winter suits most South West Sydney lawns. Kikuyu can need weekly cuts in the hottest weeks.' },
      { q: 'Do you mow the nature strip?', a: 'Yes, the nature strip in front of your house is included at no extra cost.' },
    ],
  },
  {
    slug: 'hedge-trimming',
    name: 'Hedge & shrub trimming',
    short: 'Clean, shaped hedges and trimmed shrubs, with every cutting removed.',
    image: 'hedge',
    intro:
      'Hedges and shrubs trimmed back to a clean, even shape, done with your regular mow or as a one-off job. All cuttings are raked up and taken away.',
    includes: ['Hedges squared or rounded to shape', 'Shrubs trimmed back from paths and windows', 'Cuttings raked and removed', 'Paths and lawn blown clean afterwards'],
    price: 'From $60 when added to a mow. Larger hedges quoted from a photo.',
    faqs: [
      { q: 'How often should hedges be trimmed?', a: 'Two to four times a year keeps most hedges tidy. Fast growers like murraya and lilly pilly may need more in summer.' },
    ],
  },
  {
    slug: 'garden-maintenance',
    name: 'Garden maintenance',
    short: 'Weeding, mulching and tidy-ups to keep garden beds looking sharp.',
    image: 'garden',
    intro:
      'Garden beds weeded, edged and topped up with fresh mulch, plus general tidy-ups around the yard. Book it as a one-off or add it to your regular round.',
    includes: ['Hand weeding of garden beds', 'Bed edges re-cut', 'Fresh mulch supplied and spread (quoted per job)', 'Leaves and debris cleared', 'Green waste taken away'],
    price: '$70 per hour. Mulch quoted per job.',
    faqs: [
      { q: 'Do you supply mulch?', a: "Yes. We'll quote the mulch with the job, or spread mulch you've already bought." },
    ],
  },
  {
    slug: 'lawn-care',
    name: 'Fertilise & weed control',
    short: 'Seasonal feeds and treatments for bindii, clover and onion weed.',
    image: 'fertilise',
    intro:
      'A greener, thicker lawn with fewer weeds. We apply a seasonal fertiliser and treat broadleaf weeds like bindii, clover and onion weed, timed for spring and autumn when they work best.',
    includes: ['Slow-release seasonal fertiliser', 'Selective weed treatment for broadleaf weeds', 'Advice on watering and mowing height', 'Treatment timed for spring and autumn'],
    price: 'From $60 per treatment.',
    faqs: [
      { q: 'When is the best time to treat bindii?', a: 'Late autumn to winter, before the prickles form in spring.' },
    ],
  },
  {
    slug: 'green-waste-removal',
    name: 'Green waste removal',
    short: 'Trailer-load pickups for branches, clippings and garden rubbish.',
    image: 'greenwaste',
    intro:
      "Branches, palm fronds, old clippings and garden rubbish loaded and taken away when it's more than your green bin can handle.",
    includes: ['Loading done for you', 'Branches, prunings, leaves and clippings', 'Responsible disposal at a green waste facility', 'Area swept and blown clean'],
    price: 'Quoted per trailer load. Send a photo for a fast price.',
    faqs: [
      { q: 'What can you take?', a: 'Garden waste only: branches, leaves, clippings and plants. No soil, rubble, timber or household rubbish.' },
    ],
  },
  {
    slug: 'end-of-lease-cleanups',
    name: 'End-of-lease & rental cleanups',
    short: 'Inspection-ready yards for tenants, landlords and property managers.',
    image: 'rental',
    intro:
      'Get the yard ready for the final inspection or a new tenant: overgrown lawns cut back, edges, hedges and beds tidied, and all green waste removed. We work with tenants, landlords and property managers.',
    includes: ['Overgrown lawn cut back', 'Edges, hedges and beds tidied', 'Weeds pulled from paths and pavers', 'All green waste removed', 'Before and after photos for the agent'],
    price: 'Quoted from photos, usually the same day.',
    faqs: [
      { q: 'Can you send photos to my property manager?', a: 'Yes. We send before and after photos you can forward straight to the agent.' },
    ],
  },
];

// ── Service areas (each gets a page at /lawn-mowing-<slug>) ──
export type Suburb = {
  name: string;
  slug: string;
  postcode: string;
  roundDay: string;
  intro: string; // unique local copy, 80–120 words
  lawns: string; // typical lawn / grass note
  typicalPlan: 'Courtyard' | 'Suburban' | 'Large block';
  nearby: string[]; // slugs
  faq: { q: string; a: string };
};

export const suburbs: Suburb[] = [
  {
    name: 'Hoxton Park', slug: 'hoxton-park', postcode: '2171', roundDay: 'Monday',
    intro: 'Hoxton Park is our home base, so you get first pick of days and the fastest turnaround. The established streets here have bigger backyards than the newer estates around them, often with older kikuyu lawns that grow fast in summer and need a sharp edge along long driveways.',
    lawns: 'Mostly established kikuyu and couch lawns on standard and larger blocks.',
    typicalPlan: 'Suburban',
    nearby: ['west-hoxton', 'horningsea-park', 'carnes-hill', 'prestons', 'len-waters-estate'],
    faq: { q: 'Is there a call-out fee in Hoxton Park?', a: "No. Hoxton Park is our base, so there's no travel charge; you only pay the per-visit price." },
  },
  {
    name: 'West Hoxton', slug: 'west-hoxton', postcode: '2171', roundDay: 'Monday',
    intro: 'West Hoxton sits right next to our base, with family homes on wide streets and plenty of front lawns that face the road. We mow here on our Monday round, so the street looks sharp for the week.',
    lawns: 'Mix of buffalo and kikuyu on standard family blocks.',
    typicalPlan: 'Suburban',
    nearby: ['hoxton-park', 'horningsea-park', 'carnes-hill', 'cecil-hills', 'len-waters-estate'],
    faq: { q: 'Can you mow just the front yard?', a: 'Yes. A front-yard-only mow is priced as a Courtyard visit from $55 on a regular round.' },
  },
  {
    name: 'Horningsea Park', slug: 'horningsea-park', postcode: '2171', roundDay: 'Monday',
    intro: 'Horningsea Park is a short run from Hoxton Park, with quiet streets of family homes and neat front lawns. Many yards here have narrow side passages, so we use a compact mower and carry clippings out by hand to keep your paths clean.',
    lawns: 'Buffalo and kikuyu lawns on standard suburban blocks.',
    typicalPlan: 'Suburban',
    nearby: ['hoxton-park', 'west-hoxton', 'prestons', 'carnes-hill'],
    faq: { q: 'My side gate is narrow. Is that a problem?', a: 'No. Our push mower fits standard side gates, and we carry clippings out in bags.' },
  },
  {
    name: 'Carnes Hill', slug: 'carnes-hill', postcode: '2171', roundDay: 'Wednesday',
    intro: 'Carnes Hill is right next door to our base, with modern homes around the Carnes Hill shopping centre and sports fields. Lawns here are mostly front-and-back buffalo yards that stay tidy with a fortnightly cut and a sharp edge.',
    lawns: 'Modern buffalo lawns on standard blocks.',
    typicalPlan: 'Suburban',
    nearby: ['hoxton-park', 'west-hoxton', 'horningsea-park', 'cecil-hills', 'prestons'],
    faq: { q: 'How long does a typical Carnes Hill mow take?', a: 'About 30–45 minutes for a standard front and back yard, including edges and blow-down.' },
  },
  {
    name: 'Prestons', slug: 'prestons', postcode: '2170', roundDay: 'Tuesday',
    intro: 'Prestons mixes established streets with newer pockets, so we mow everything from small courtyards to big backyards here. Our Tuesday round covers Prestons, Casula and Liverpool, so you get the same day every visit.',
    lawns: 'Everything from small courtyards to large established kikuyu backyards.',
    typicalPlan: 'Suburban',
    nearby: ['casula', 'liverpool', 'hoxton-park', 'horningsea-park', 'edmondson-park'],
    faq: { q: 'Do you mow both sides of a corner block?', a: 'Yes. Corner blocks are priced by total lawn area, nature strips included.' },
  },
  {
    name: 'Casula', slug: 'casula', postcode: '2170', roundDay: 'Tuesday',
    intro: 'Casula has a lot of established homes with generous backyards and slopes down towards the Georges River. We take care on sloped lawns and banks, and mow Casula on our Tuesday round with Prestons and Liverpool.',
    lawns: 'Established kikuyu and couch, often with slopes and banks.',
    typicalPlan: 'Suburban',
    nearby: ['prestons', 'liverpool', 'edmondson-park'],
    faq: { q: 'Can you mow steep slopes?', a: 'Yes, within safe limits. Very steep banks are quoted from a photo first.' },
  },
  {
    name: 'Liverpool', slug: 'liverpool', postcode: '2170', roundDay: 'Tuesday',
    intro: 'From houses and townhouses to rentals managed by local agents, we mow across Liverpool on our Tuesday round. Many Liverpool customers are landlords and property managers, so we send before and after photos you can forward straight to the agent.',
    lawns: 'Houses, townhouses and rental properties of all sizes.',
    typicalPlan: 'Courtyard',
    nearby: ['casula', 'prestons', 'green-valley'],
    faq: { q: 'Do you work with property managers?', a: 'Yes. We can be booked by the agent or landlord and send photos after every visit.' },
  },
  {
    name: 'Edmondson Park', slug: 'edmondson-park', postcode: '2174', roundDay: 'Thursday',
    intro: 'Edmondson Park is full of new homes around Ed.Square and the station, many on compact lots with small, neat lawns. These are perfect for our Courtyard plan: quick, tidy and great value on a regular round.',
    lawns: 'New-estate buffalo lawns on compact lots.',
    typicalPlan: 'Courtyard',
    nearby: ['leppington', 'prestons', 'casula', 'catherine-field'],
    faq: { q: 'My lawn is tiny. Is it worth booking?', a: 'Yes. Courtyard lawns start at $55 per visit on a regular round, edges and clippings included.' },
  },
  {
    name: 'Leppington', slug: 'leppington', postcode: '2179', roundDay: 'Thursday',
    intro: 'Leppington has grown fast around the station, with new estates next to older semi-rural blocks. We mow both: small new-estate lawns on our Courtyard plan and bigger blocks on Large block pricing, all on our Thursday round.',
    lawns: 'New-estate lawns and larger semi-rural blocks.',
    typicalPlan: 'Courtyard',
    nearby: ['edmondson-park', 'austral', 'catherine-field', 'bringelly'],
    faq: { q: 'Do you mow new turf?', a: "Yes, once it's rooted in. We mow new turf on a higher setting for the first few cuts." },
  },
  {
    name: 'Catherine Field', slug: 'catherine-field', postcode: '2557', roundDay: 'Thursday',
    intro: 'Catherine Field mixes new estates with larger semi-rural lots. We mow new-estate lawns on our Thursday round and quote acreage from a photo or a quick look on the map.',
    lawns: 'New-estate lawns and semi-rural lots.',
    typicalPlan: 'Suburban',
    nearby: ['leppington', 'edmondson-park', 'bringelly'],
    faq: { q: 'Do you mow acreage?', a: 'Yes. Acreage is quoted from $180 depending on area and access.' },
  },
  {
    name: 'Austral', slug: 'austral', postcode: '2179', roundDay: 'Friday',
    intro: 'Austral has everything from brand-new estates to big semi-rural blocks and vacant land. We mow new-estate lawns on our Friday round and handle larger blocks and acreage too, priced from a photo or a quick look on the map.',
    lawns: 'New estates plus large semi-rural blocks and acreage.',
    typicalPlan: 'Large block',
    nearby: ['leppington', 'middleton-grange', 'elizabeth-hills', 'bringelly', 'len-waters-estate'],
    faq: { q: 'Can you mow vacant land?', a: 'Yes. Vacant blocks and long grass are quoted from a photo, often the same day.' },
  },
  {
    name: 'Middleton Grange', slug: 'middleton-grange', postcode: '2171', roundDay: 'Friday',
    intro: 'Middleton Grange is a newer estate of family homes, close to Austral and Elizabeth Hills. Most lawns are modern buffalo front and back yards that look their best with a regular fortnightly cut.',
    lawns: 'Modern buffalo lawns on family-sized blocks.',
    typicalPlan: 'Suburban',
    nearby: ['elizabeth-hills', 'austral', 'len-waters-estate', 'hoxton-park'],
    faq: { q: 'What day do you mow Middleton Grange?', a: 'Friday, on the same round as Austral and Elizabeth Hills.' },
  },
  {
    name: 'Elizabeth Hills', slug: 'elizabeth-hills', postcode: '2171', roundDay: 'Friday',
    intro: 'Elizabeth Hills is one of the newest estates near us, with modern homes and neat front lawns. We mow here on our Friday round, so the whole street can share the same day.',
    lawns: 'New-estate buffalo lawns on compact and standard lots.',
    typicalPlan: 'Courtyard',
    nearby: ['middleton-grange', 'austral', 'len-waters-estate', 'cecil-hills'],
    faq: { q: 'Is there a street discount?', a: 'Yes. Get $5 off every visit when two or more neighbours on your street book.' },
  },
  {
    name: 'Len Waters Estate', slug: 'len-waters-estate', postcode: '2171', roundDay: 'Monday',
    intro: 'Len Waters Estate is just west of Hoxton Park, so it sits on our Monday round. Homes here have tidy front lawns and modest backyards that suit a fortnightly Suburban visit.',
    lawns: 'Buffalo and couch lawns on standard blocks.',
    typicalPlan: 'Suburban',
    nearby: ['hoxton-park', 'west-hoxton', 'middleton-grange', 'austral'],
    faq: { q: 'Do I need to be home?', a: "No. Leave the side gate unlocked and we'll text you a photo when we're done." },
  },
  {
    name: 'Cecil Hills', slug: 'cecil-hills', postcode: '2171', roundDay: 'Wednesday',
    intro: 'Cecil Hills has established homes on generous blocks, many with large front lawns and mature hedges. It pairs well with our hedge trimming: one visit, lawn and hedges done.',
    lawns: 'Established lawns on larger blocks, often with mature hedges.',
    typicalPlan: 'Large block',
    nearby: ['carnes-hill', 'west-hoxton', 'edensor-park', 'elizabeth-hills'],
    faq: { q: 'Can you do hedges on the same visit?', a: 'Yes. Hedge trimming starts from $60 when added to a mow.' },
  },
  {
    name: 'Green Valley', slug: 'green-valley', postcode: '2168', roundDay: 'Saturday',
    intro: 'Green Valley has older homes on bigger blocks, often with established kikuyu that races away in summer. We mow here on our Saturday round and can catch up an overgrown lawn with a first-cut visit.',
    lawns: 'Established kikuyu on larger, older blocks.',
    typicalPlan: 'Large block',
    nearby: ['hinchinbrook', 'liverpool', 'bonnyrigg', 'edensor-park'],
    faq: { q: 'My lawn is really overgrown. What does that cost?', a: 'A first cut is +$40 on top of the normal price, or $70/hr if it is very long.' },
  },
  {
    name: 'Hinchinbrook', slug: 'hinchinbrook', postcode: '2168', roundDay: 'Saturday',
    intro: 'Hinchinbrook sits between Green Valley and Hoxton Park, with family homes and tidy front lawns. We mow it on our Saturday round, with no call-out fee.',
    lawns: 'Buffalo and kikuyu lawns on standard blocks.',
    typicalPlan: 'Suburban',
    nearby: ['green-valley', 'hoxton-park', 'liverpool', 'bonnyrigg'],
    faq: { q: 'Do you mow on Saturdays?', a: 'Yes. Saturday is our Hinchinbrook and Green Valley round.' },
  },
  {
    name: 'Edensor Park', slug: 'edensor-park', postcode: '2176', roundDay: 'Saturday',
    intro: 'Edensor Park has established family homes with roomy backyards and hedges along the front. We mow here on our Saturday round and can trim hedges on the same visit.',
    lawns: 'Established lawns on standard to larger blocks.',
    typicalPlan: 'Suburban',
    nearby: ['bonnyrigg', 'cecil-hills', 'green-valley'],
    faq: { q: 'Do you take the clippings?', a: 'Yes, every visit, unless you want them for your compost.' },
  },
  {
    name: 'Bonnyrigg', slug: 'bonnyrigg', postcode: '2177', roundDay: 'Saturday',
    intro: 'Bonnyrigg mixes established homes and newer townhouses, so we mow everything from small courtyards to full backyards. Our Saturday round covers Bonnyrigg, Edensor Park and Green Valley.',
    lawns: 'Courtyards, townhouses and full-size backyards.',
    typicalPlan: 'Courtyard',
    nearby: ['edensor-park', 'green-valley', 'hinchinbrook'],
    faq: { q: 'Do you mow townhouse courtyards?', a: 'Yes. Small courtyards are on our Courtyard plan from $55 per visit.' },
  },
  {
    name: 'Bringelly', slug: 'bringelly', postcode: '2556', roundDay: 'Friday',
    intro: 'Bringelly is mostly larger semi-rural lots, with more development coming around the new airport. We mow big lawns and acreage here on our Friday round, priced from a photo or a quick look on the map.',
    lawns: 'Semi-rural lots and acreage.',
    typicalPlan: 'Large block',
    nearby: ['austral', 'leppington', 'catherine-field'],
    faq: { q: 'How do you price acreage?', a: 'From a photo or satellite view, from $180 depending on area and access.' },
  },
];

export const suburbBySlug = (slug: string) => suburbs.find((s) => s.slug === slug);
export const planByName = (name: string) => plans.find((p) => p.name === name)!;
export const formatPlanPrice = (p: Plan, kind: 'regular' | 'oneOff') => {
  const v = p[kind];
  if (v == null) return 'Quote';
  return `${p.from ? 'from ' : ''}$${v}`;
};

// Real reviews only. Leave the array empty to hide the section and the nav link.
export const reviews: { quote: string; name: string; suburb: string }[] = [
  // { quote: '…', name: 'Sarah', suburb: 'Prestons' },
];

export const faqs = [
  { q: 'Do I need to be home?', a: "No. Leave the side gate unlocked and we'll text you a photo when we're done." },
  { q: 'What if it rains on my day?', a: 'We move you to the next dry day and let you know by text.' },
  { q: 'Do you take the clippings?', a: 'Yes, every visit, unless you would like them for your compost.' },
  { q: 'Is there a lock-in contract?', a: 'No. Pause or cancel your round any time.' },
  { q: 'How do I pay?', a: 'By card or bank transfer after each visit. Nothing to pay upfront.' },
];
