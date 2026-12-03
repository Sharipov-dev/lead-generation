import { SIGNAL_PRESETS } from '../model/catalog';
import { ONBOARDING_STEPS, POPULARITY_LEVELS, SIGNAL_IDS } from '../model/types';
import type {
  Language, OnboardingStep, OutreachChannel, PopularityLevel, PriceRange, SearchArea, SearchProfile,
  ServiceId, SignalId, SignalMap, SignalWeight, StepInput,
} from '../model/types';

export type OnboardingScreen = OnboardingStep | 'final';

/** Client-side form state for the whole onboarding. `signals` holds only the user's overrides. */
export interface OnboardingDraft {
  website: string;
  services: ServiceId[];
  otherService: string;
  offer: string;
  price: PriceRange | null;
  industries: string[];
  pastClients: string[];
  avoid: string[];
  areas: SearchArea[];
  languages: Language[];
  languageOther: string;
  signals: SignalMap;
  popularity: PopularityLevel[];
  noChains: boolean;
  channels: OutreachChannel[];
}

export function draftFromProfile(profile: SearchProfile | null): OnboardingDraft {
  const past = profile?.pastClients ?? [];

  return {
    website: profile?.website ?? '',
    services: profile?.services ?? [],
    otherService: profile?.otherService ?? '',
    offer: profile?.offer ?? '',
    price: profile?.price ?? null,
    industries: profile?.industries ?? [],
    pastClients: [past[0] ?? '', past[1] ?? '', past[2] ?? ''],
    avoid: profile?.avoid ?? [],
    areas: profile?.areas ?? [],
    languages: profile?.languages ?? ['English'],
    languageOther: profile?.languageOther ?? '',
    signals: profile?.signals ?? {},
    popularity: profile?.popularity ?? [...POPULARITY_LEVELS],
    noChains: profile?.noChains ?? true,
    channels: profile?.channels ?? [],
  };
}

export function initialScreen(profile: SearchProfile | null): OnboardingScreen {
  if (!profile) return 1;
  // Profiles saved with the removed "anywhere in Canada" option have no area: ask for one again.
  if (profile.currentStep > 3 && !profile.areas.length) return 3;
  return profile.completedAt ? 'final' : profile.currentStep;
}

export function nextScreen(step: OnboardingStep): OnboardingScreen {
  return ONBOARDING_STEPS.find((s) => s === step + 1) ?? 'final';
}

export function previousScreen(screen: OnboardingScreen): OnboardingStep | null {
  const current = screen === 'final' ? ONBOARDING_STEPS.length + 1 : screen;
  return ONBOARDING_STEPS.find((s) => s === current - 1) ?? null;
}

export function toggleIn<T>(list: readonly T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

/** Presets for the selected services, with the user's overrides on top. */
export function resolveSignals(services: readonly ServiceId[], overrides: SignalMap): Record<SignalId, SignalWeight> {
  const result: Record<SignalId, SignalWeight> = {
    projects: 'ignore', mentions: 'ignore', multisite: 'ignore', growing: 'ignore', site: 'ignore', reviews: 'ignore',
    rating: 'ignore', claimed: 'ignore', replies: 'ignore', booking: 'ignore', ads: 'ignore', new: 'ignore',
  };

  for (const service of services) {
    const preset = SIGNAL_PRESETS[service] ?? {};
    for (const id of SIGNAL_IDS) {
      if (preset[id] === 'must') result[id] = 'must';
      else if (preset[id] === 'nice' && result[id] === 'ignore') result[id] = 'nice';
    }
  }

  return { ...result, ...overrides };
}

/** What still blocks "Continue" on a step, or null when the step is complete. */
export function missingForStep(step: OnboardingStep, d: OnboardingDraft): string | null {
  switch (step) {
    case 1:
      if (!d.services.length) return 'Pick at least one service';
      if (d.services.includes('other') && !d.otherService.trim()) return 'Tell us what “Something else” is';
      if (!d.offer.trim()) return 'Describe your offer';
      if (!d.price) return 'Pick a typical price';
      return null;
    case 2:
      return d.industries.length ? null : 'Add at least one industry';
    case 3:
      if (!d.languages.length) return 'Pick a language';
      return d.areas.length ? null : 'Add at least one area';
    case 5:
      return d.popularity.length ? null : 'Pick at least one popularity level';
    case 6:
      return d.channels.length ? null : 'Pick at least one channel';
    default:
      return null;
  }
}

/** Builds the `saveStepAction` payload. Cleared text fields are sent as '' so the server stores null. */
export function stepInput(step: OnboardingStep, d: OnboardingDraft): StepInput {
  switch (step) {
    case 1:
      return {
        step,
        data: {
          website: d.website.trim(),
          filledFromSite: false,
          services: d.services,
          otherService: d.services.includes('other') ? d.otherService.trim() : '',
          offer: d.offer.trim(),
          price: d.price ?? undefined,
        },
      };
    case 2:
      return {
        step,
        data: {
          industries: d.industries,
          pastClients: d.pastClients.map((p) => p.trim()).filter(Boolean),
          avoid: d.avoid,
        },
      };
    case 3:
      return {
        step,
        data: {
          areas: d.areas,
          languages: d.languages,
          languageOther: d.languages.includes('Other') ? d.languageOther.trim() : '',
        },
      };
    case 4:
      return { step, data: { signals: resolveSignals(d.services, d.signals) } };
    case 5:
      return { step, data: { popularity: d.popularity, noChains: d.noChains } };
    case 6:
      return { step, data: { channels: d.channels } };
    case 7:
      return { step, data: {} };
  }
}
