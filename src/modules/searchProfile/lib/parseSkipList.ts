import type { ExclusionInput, ExclusionSource } from '../model/types';

const MAPS_HOSTS = ['google.com/maps', 'maps.google.', 'goo.gl/maps', 'maps.app.goo.gl'];

/**
 * Turns pasted text or CSV rows (one business per line: a name, a website or a Google Maps link)
 * into exclusion inputs. Blank lines are skipped.
 */
export function parseSkipList(text: string, source: ExclusionSource): ExclusionInput[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.split(',')[0].trim())
    .filter(Boolean)
    .map((value) => {
      if (MAPS_HOSTS.some((h) => value.includes(h))) return { mapsUrl: value, source };
      if (/^[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(value.replace(/^https?:\/\//, ''))) {
        return { domain: value.replace(/^https?:\/\//, '').replace(/\/.*$/, '').toLowerCase(), source };
      }
      return { name: value, source };
    });
}
