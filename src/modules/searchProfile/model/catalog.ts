import type {
  Language, OnboardingStep, OutreachChannel, PopularityLevel, PriceRange, ServiceId, SignalId, SignalWeight,
} from './types';

/** Labels and option lists shown in the onboarding (design: leadscout onboarding). */

export const SERVICE_OPTIONS: { id: ServiceId; label: string; group: 'trade' | 'digital' }[] = [
  { id: 'construction', label: 'Construction & renovation', group: 'trade' },
  { id: 'trades', label: 'Plumbing, electrical & HVAC', group: 'trade' },
  { id: 'cleaning', label: 'Cleaning & facility services', group: 'trade' },
  { id: 'supplies', label: 'Supplies & equipment', group: 'trade' },
  { id: 'pro', label: 'Bookkeeping, IT & other services', group: 'trade' },
  { id: 'web', label: 'Websites', group: 'digital' },
  { id: 'seo', label: 'Local SEO / Google profile', group: 'digital' },
  { id: 'ads', label: 'Paid ads', group: 'digital' },
  { id: 'social', label: 'Social media', group: 'digital' },
  { id: 'rep', label: 'Reviews & reputation', group: 'digital' },
  { id: 'crm', label: 'Online booking / CRM', group: 'digital' },
  { id: 'photo', label: 'Photo & video', group: 'digital' },
  { id: 'other', label: 'Something else', group: 'digital' },
];

export const PRICE_OPTIONS: { id: PriceRange; label: string }[] = [
  { id: 'under_500', label: 'Under $500' },
  { id: '500_2k', label: '$500–2k' },
  { id: '2k_5k', label: '$2k–5k' },
  { id: '5k_plus', label: '$5k+' },
  { id: 'retainer', label: 'Monthly retainer' },
];

export const INDUSTRY_SUGGESTIONS: Partial<Record<ServiceId, string[]>> = {
  construction: ['Renovation contractors', 'Property managers', 'Interior designers', 'Kitchen & bath showrooms', 'Architects', 'Restaurants'],
  trades: ['Property managers', 'Restaurants', 'Clinics', 'Gyms', 'Law firms'],
  cleaning: ['Clinics', 'Dentists', 'Law firms', 'Accountants', 'Gyms', 'Restaurants', 'Property managers'],
  supplies: ['Restaurants', 'Cafés', 'Salons', 'Clinics', 'Renovation contractors'],
  pro: ['Renovation contractors', 'Restaurants', 'Clinics', 'Retail stores', 'Real estate'],
  web: ['Dentists', 'Restaurants', 'Plumbers', 'Law firms', 'Salons'],
  seo: ['Dentists', 'Roofers', 'Auto repair', 'Law firms', 'Clinics'],
  ads: ['Restaurants', 'Gyms', 'Real estate', 'Med spas'],
  rep: ['Restaurants', 'Dentists', 'Hotels', 'Auto repair'],
  social: ['Cafés', 'Salons', 'Gyms', 'Boutiques'],
  crm: ['Salons', 'Physiotherapy', 'Barbers', 'Clinics'],
  photo: ['Restaurants', 'Real estate', 'Hotels', 'Boutiques'],
};

// Matches docs/research/industry-place-types.json in the backend: Offices and Warehouses are
// not searchable on Google Maps, and Real estate agencies are the same businesses as Real estate.
export const INDUSTRY_CATEGORIES = [
  'Renovation contractors', 'General contractors', 'Property managers', 'Interior designers', 'Architects',
  'Kitchen & bath showrooms', 'Retail stores', 'Schools',
  'Dentists', 'Orthodontists', 'Restaurants', 'Cafés', 'Bakeries', 'Plumbers', 'Electricians', 'Roofers',
  'Landscaping', 'Cleaning services', 'Law firms', 'Accountants', 'Salons', 'Barbers', 'Gyms', 'Yoga studios',
  'Physiotherapy', 'Chiropractors', 'Veterinarians', 'Auto repair', 'Car dealers', 'Real estate', 'Hotels',
  'Florists', 'Med spas', 'Boutiques', 'Clinics', 'Daycares', 'Bars & nightclubs', 'Pawn shops', 'Cannabis stores',
];

export const AVOID_DEFAULTS = ['Bars & nightclubs', 'Car dealers', 'Pawn shops', 'Cannabis stores'];

export const CITIES: { city: string; region: string }[] = [
  { city: 'Toronto', region: 'ON' }, { city: 'Ottawa', region: 'ON' }, { city: 'Mississauga', region: 'ON' },
  { city: 'Brampton', region: 'ON' }, { city: 'Hamilton', region: 'ON' }, { city: 'London', region: 'ON' },
  { city: 'Markham', region: 'ON' }, { city: 'Vaughan', region: 'ON' }, { city: 'Kitchener', region: 'ON' },
  { city: 'Waterloo', region: 'ON' }, { city: 'Windsor', region: 'ON' }, { city: 'Oakville', region: 'ON' },
  { city: 'Burlington', region: 'ON' }, { city: 'Richmond Hill', region: 'ON' }, { city: 'Oshawa', region: 'ON' },
  { city: 'Barrie', region: 'ON' }, { city: 'Guelph', region: 'ON' }, { city: 'Kingston', region: 'ON' },
  { city: 'St. Catharines', region: 'ON' }, { city: 'Sudbury', region: 'ON' }, { city: 'Thunder Bay', region: 'ON' },
  { city: 'Montréal', region: 'QC' }, { city: 'Québec City', region: 'QC' }, { city: 'Laval', region: 'QC' },
  { city: 'Gatineau', region: 'QC' }, { city: 'Longueuil', region: 'QC' }, { city: 'Sherbrooke', region: 'QC' },
  { city: 'Vancouver', region: 'BC' }, { city: 'Surrey', region: 'BC' }, { city: 'Burnaby', region: 'BC' },
  { city: 'Richmond', region: 'BC' }, { city: 'Victoria', region: 'BC' }, { city: 'Kelowna', region: 'BC' },
  { city: 'Abbotsford', region: 'BC' }, { city: 'Calgary', region: 'AB' }, { city: 'Edmonton', region: 'AB' },
  { city: 'Red Deer', region: 'AB' }, { city: 'Lethbridge', region: 'AB' }, { city: 'Winnipeg', region: 'MB' },
  { city: 'Saskatoon', region: 'SK' }, { city: 'Regina', region: 'SK' }, { city: 'Halifax', region: 'NS' },
  { city: 'Moncton', region: 'NB' }, { city: 'Saint John', region: 'NB' }, { city: 'Fredericton', region: 'NB' },
  { city: "St. John's", region: 'NL' }, { city: 'Charlottetown', region: 'PE' }, { city: 'Whitehorse', region: 'YT' },
  { city: 'Yellowknife', region: 'NT' },
];

export const LANGUAGE_OPTIONS: Language[] = ['English', 'French', 'Other'];

export const SIGNAL_OPTIONS: {
  id: SignalId; kind: 'trade' | 'digital' | 'both'; label: string; desc: string; short: string;
}[] = [
  // 'replies' is not offered: we can't tell whether owners reply to reviews (see backend docs/ROADMAP.md, TASK-10)
  { id: 'projects', kind: 'trade', label: 'Does projects that need your work', desc: 'Their site or reviews mention jobs like yours — e.g. bathroom remodels for a tile installer.', short: 'projects like the ones you do' },
  { id: 'mentions', kind: 'trade', label: 'Reviews mention a problem you fix', desc: 'e.g. “dirty”, “leaky”, “worn floors” — we match review words to what you sell.', short: 'reviews that mention a problem you fix' },
  { id: 'multisite', kind: 'trade', label: 'Several locations or buildings', desc: 'Multi-site businesses and property managers with a lot of space to look after.', short: 'several locations or buildings' },
  { id: 'growing', kind: 'trade', label: 'Growing fast', desc: 'Lots of new reviews, new hires or a new location in the last year.', short: 'fast growth' },
  { id: 'site', kind: 'digital', label: 'No website or outdated website', desc: 'No site at all, or one that is slow, not mobile-friendly or years old.', short: 'no website or an outdated one' },
  { id: 'reviews', kind: 'digital', label: 'Few reviews compared to competitors nearby', desc: 'Far fewer Google reviews than similar businesses around them.', short: 'few reviews' },
  { id: 'rating', kind: 'both', label: 'Rating below 4.0', desc: 'Customers are unhappy — and it shows on their profile.', short: 'a rating below 4.0' },
  { id: 'claimed', kind: 'digital', label: 'Google profile not claimed', desc: 'Nobody manages their listing: hours, photos and replies are missing.', short: 'an unclaimed Google profile' },
  { id: 'booking', kind: 'digital', label: 'No online booking', desc: 'Customers can only call or walk in.', short: 'no online booking' },
  { id: 'ads', kind: 'digital', label: 'Not running ads', desc: "We couldn't find any active search or social ads.", short: 'no ads running' },
  { id: 'new', kind: 'both', label: 'Recently opened', desc: 'Opened in the last 12 months — often still fitting out and buying.', short: 'opened recently' },
];

/** Default signal weights per service. Merged across selected services; user choices override them. */
export const SIGNAL_PRESETS: Partial<Record<ServiceId, Partial<Record<SignalId, SignalWeight>>>> = {
  construction: { projects: 'must', growing: 'nice', new: 'nice' },
  trades: { multisite: 'must', mentions: 'nice', new: 'nice' },
  cleaning: { mentions: 'must', multisite: 'nice', rating: 'nice' },
  supplies: { new: 'must', growing: 'nice' },
  pro: { growing: 'must', new: 'nice' },
  web: { site: 'must', reviews: 'nice', booking: 'nice' },
  seo: { claimed: 'must', reviews: 'nice' },
  rep: { rating: 'must', reviews: 'nice' },
  ads: { ads: 'must', new: 'nice' },
  crm: { booking: 'must' },
  social: { reviews: 'nice', new: 'nice' },
  photo: { reviews: 'nice', new: 'nice' },
};

/** Popularity = Google reviews compared with businesses of the same kind in the same city. */
export const POPULARITY_OPTIONS: { id: PopularityLevel; title: string; sub: string; dots: number }[] = [
  { id: 'low', title: 'Few reviews', sub: 'Newer or not well known yet', dots: 1 },
  { id: 'medium', title: 'Some reviews', sub: 'Typical for their area', dots: 3 },
  { id: 'high', title: 'Many reviews', sub: 'Well known locally', dots: 6 },
];

export const CHANNEL_OPTIONS: { id: OutreachChannel; title: string; sub: string }[] = [
  { id: 'email', title: 'Email', sub: 'Personal first emails, written for you' },
  { id: 'phone', title: 'Phone', sub: 'Numbers from their Google profile' },
  { id: 'dm', title: 'Instagram DM', sub: 'Only businesses with an active account' },
];

/** Step headings: [dark part, muted part, hint]. */
export const STEP_COPY: Record<OnboardingStep, [string, string, string]> = {
  1: ['What do you', 'sell?', 'Trades, services or digital — tell us what you do.'],
  2: ['Who are your', 'ideal clients?', 'Pick the kinds of businesses you usually work with.'],
  3: ['Where do you look', 'for clients?', 'Add the cities or neighbourhoods you cover.'],
  4: ['What makes a business', 'a good fit?', 'We picked these based on what you sell. Adjust if needed.'],
  5: ['How well known', 'should they be?', 'Based on Google reviews, compared with similar businesses in the same city.'],
  6: ['How do you', 'reach out?', "We'll only show businesses you can actually contact this way."],
  7: ['Anyone we', 'should skip?', "Your current clients or people you've already contacted — we'll never show them as leads."],
};
