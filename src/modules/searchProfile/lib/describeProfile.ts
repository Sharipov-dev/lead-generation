import {
  CHANNEL_OPTIONS, PRICE_OPTIONS, SERVICE_OPTIONS, SIGNAL_OPTIONS, SIZE_OPTIONS,
} from '../model/catalog';
import { resolveSignals, type OnboardingDraft } from './onboardingDraft';
import type { OnboardingStep, SignalWeight } from '../model/types';

export interface ProfileRow {
  label: string;
  value: string;
  step: OnboardingStep;
}

/** A piece of the final summary sentence. Parts with a `step` link back to that step. */
export interface SummaryPart {
  text: string;
  step?: OnboardingStep;
  what?: string;
}

export function joinList(items: string[], word = 'and'): string {
  if (items.length <= 1) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} ${word} ${items[items.length - 1]}`;
}

function serviceLabels(d: OnboardingDraft): string[] {
  return d.services.map((id) =>
    id === 'other'
      ? d.otherService.trim() || 'Other'
      : (SERVICE_OPTIONS.find((s) => s.id === id)?.label ?? id),
  );
}

function signalsWith(d: OnboardingDraft, weight: SignalWeight) {
  if (!d.services.length) return [];
  const signals = resolveSignals(d.services, d.signals);
  return SIGNAL_OPTIONS.filter((s) => signals[s.id] === weight);
}

function channelTitles(d: OnboardingDraft): string[] {
  return CHANNEL_OPTIONS.filter((c) => d.channels.includes(c.id)).map((c) => c.title);
}

/** Rows of the live "Your search profile" panel. Size is hidden until the user reaches step 5 (it has defaults). */
export function profileRows(d: OnboardingDraft, skipCount: number, showSize: boolean): ProfileRow[] {
  const sizes = SIZE_OPTIONS.filter((z) => d.sizes.includes(z.id)).map((z) => `${z.title} (${z.sub})`);
  const languages = d.languages.map((l) => (l === 'Other' ? d.languageOther.trim() || 'Other' : l));

  return [
    { label: 'SELLS', value: serviceLabels(d).join(', '), step: 1 },
    { label: 'OFFER', value: d.offer.trim(), step: 1 },
    { label: 'PRICE', value: PRICE_OPTIONS.find((p) => p.id === d.price)?.label ?? '', step: 1 },
    { label: 'CLIENTS', value: d.industries.join(', '), step: 2 },
    { label: 'LIKE', value: d.pastClients.map((p) => p.trim()).filter(Boolean).join(', '), step: 2 },
    { label: 'AVOID', value: d.avoid.join(', '), step: 2 },
    {
      label: 'AREA',
      value: d.anywhere ? 'Anywhere in Canada' : d.areas.map((a) => `${a.city} · ${a.radiusKm} km`).join(', '),
      step: 3,
    },
    { label: 'LANGUAGES', value: languages.join(', '), step: 3 },
    { label: 'MUST HAVE', value: signalsWith(d, 'must').map((s) => s.label).join(', '), step: 4 },
    { label: 'NICE TO HAVE', value: signalsWith(d, 'nice').map((s) => s.label).join(', '), step: 4 },
    {
      label: 'SIZE',
      value: showSize && sizes.length ? sizes.join(', ') + (d.noChains ? ' · no chains' : '') : '',
      step: 5,
    },
    { label: 'OUTREACH', value: channelTitles(d).join(', '), step: 6 },
    { label: 'SKIP LIST', value: skipCount ? `${skipCount} businesses` : '', step: 7 },
  ];
}

function sizePhrase(d: OnboardingDraft): string {
  const has = (id: string) => d.sizes.some((s) => s === id);
  let phrase: string;
  if (has('solo') && has('small') && has('medium')) phrase = 'any size';
  else if (has('small') && has('medium')) phrase = '2 people and up';
  else if (has('solo') && has('small')) phrase = 'up to 10 people';
  else if (has('solo') && has('medium')) phrase = 'solo owners or 10+ people';
  else if (has('solo')) phrase = 'solo owners';
  else if (has('small')) phrase = '2–10 people';
  else phrase = '10+ people';
  return d.noChains ? `independent, ${phrase}` : phrase;
}

/** The "We'll look for … in … — …" sentence on the review screen. */
export function profileSummary(d: OnboardingDraft, skipCount: number): SummaryPart[] {
  const parts: SummaryPart[] = [];
  const plain = (text: string) => parts.push({ text });
  const link = (text: string, step: OnboardingStep, what: string) => parts.push({ text, step, what });

  const industries = d.industries.map((x) => x.toLowerCase());
  const musts = signalsWith(d, 'must');
  const nices = signalsWith(d, 'nice');
  const channels = channelTitles(d);

  plain("We'll look for ");
  link(industries.length ? joinList(industries) : 'local businesses', 2, 'industries');
  plain(' in ');
  link(d.anywhere ? 'anywhere in Canada' : joinList(d.areas.map((a) => a.city)), 3, 'area');
  plain(' — ');
  link(sizePhrase(d), 5, 'business size');
  plain('. ');

  if (musts.length) {
    plain('Hot leads have ');
    link(joinList(musts.map((s) => s.short)), 4, 'must-haves');
  } else {
    plain('Every match counts as a lead');
  }
  if (nices.length) {
    plain('; ');
    link(joinList(nices.map((s) => s.short)), 4, 'nice-to-haves');
    plain(nices.length > 1 ? ' are a bonus' : ' is a bonus');
  }
  plain('. ');

  const emailOnly = d.channels.length === 1 && d.channels[0] === 'email';
  const reach = channels.map((c) => (c === 'Instagram DM' ? c : c.toLowerCase()));
  link(emailOnly ? 'Email only.' : `Reach them by ${joinList(reach, 'or')}.`, 6, 'outreach');

  if (skipCount) {
    plain(' We’ll skip ');
    link(`${skipCount} businesses you already know`, 7, 'skip list');
    plain('.');
  }

  return parts;
}
