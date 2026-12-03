import type { FoundPlace } from '../model/types';

/** Tag colours from the design's lead table: web problems, reviews/reach, contact, tech. */
export type TagTone = 'web' | 'rev' | 'own' | 'tech';

export interface PlaceTag {
  label: string;
  tone: TagTone;
}

const MAX_TAGS = 4;
/** A copyright year this old in the footer suggests a site nobody maintains. */
const STALE_SITE_YEARS = 3;

/**
 * Short facts about a business for the "What we found" column, most useful for outreach first.
 * Built only from what the API returned (Google listing + the business's own website).
 */
export function placeTags(place: FoundPlace, currentYear: number): PlaceTag[] {
  const tags: PlaceTag[] = [];
  const site = place.site;

  if (!place.website) tags.push({ label: 'No website', tone: 'web' });
  else if (site?.status === 'unreachable') tags.push({ label: 'Website down', tone: 'web' });
  else if (site?.status === 'thin') tags.push({ label: 'Thin website', tone: 'web' });

  if (site?.footerYear && currentYear - site.footerYear >= STALE_SITE_YEARS) {
    tags.push({ label: `Site from ${site.footerYear}`, tone: 'web' });
  }
  if (site?.mobileReady === false) tags.push({ label: 'Not mobile-friendly', tone: 'web' });
  if (site?.emails.length) tags.push({ label: 'Email found', tone: 'own' });
  if (site?.bookingTools.length) tags.push({ label: `Books via ${site.bookingTools[0]}`, tone: 'tech' });
  if (site?.adPixels.length) tags.push({ label: 'Runs ads', tone: 'tech' });
  if (place.otherListings.length) {
    const n = place.otherListings.length;
    tags.push({ label: `+${n} listing${n === 1 ? '' : 's'}`, tone: 'rev' });
  }
  if (site?.platform) tags.push({ label: site.platform, tone: 'tech' });

  return tags.slice(0, MAX_TAGS);
}

/** "Plumber" from Google's `plumber`, `general_contractor` → "General contractor". */
export function placeTypeLabel(type: string | null): string | null {
  if (!type) return null;
  const words = type.replace(/_/g, ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Only http(s) links from API data become hrefs (no `javascript:` and the like). */
export function externalUrl(url: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : null;
  } catch {
    return null;
  }
}
