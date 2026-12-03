/** Closed lists from the onboarding design (design/onboarding). */
export const SERVICE_IDS = [
  'construction', 'trades', 'cleaning', 'supplies', 'pro',
  'web', 'seo', 'ads', 'social', 'rep', 'crm', 'photo', 'other',
] as const;
export const PRICE_RANGES = ['under_500', '500_2k', '2k_5k', '5k_plus', 'retainer'] as const;
export const LANGUAGES = ['English', 'French', 'Other'] as const;
// 'replies' stays only so saved profiles still parse; it is no longer offered in onboarding.
export const SIGNAL_IDS = [
  'projects', 'mentions', 'multisite', 'growing', 'site', 'reviews',
  'rating', 'claimed', 'replies', 'booking', 'ads', 'new',
] as const;
export const SIGNAL_WEIGHTS = ['must', 'nice', 'ignore'] as const;
/** Google review count compared with businesses of the same niche in the same city. */
export const POPULARITY_LEVELS = ['low', 'medium', 'high'] as const;
export const OUTREACH_CHANNELS = ['email', 'phone', 'dm'] as const;
export const EXCLUSION_SOURCES = ['csv', 'manual'] as const;
export const ONBOARDING_STEPS = [1, 2, 3, 4, 5, 6, 7] as const;

export type ServiceId = (typeof SERVICE_IDS)[number];
export type PriceRange = (typeof PRICE_RANGES)[number];
export type Language = (typeof LANGUAGES)[number];
export type SignalId = (typeof SIGNAL_IDS)[number];
export type SignalWeight = (typeof SIGNAL_WEIGHTS)[number];
export type PopularityLevel = (typeof POPULARITY_LEVELS)[number];
export type OutreachChannel = (typeof OUTREACH_CHANNELS)[number];
export type ExclusionSource = (typeof EXCLUSION_SOURCES)[number];
export type OnboardingStep = (typeof ONBOARDING_STEPS)[number];

export interface SearchArea {
  city: string;
  region: string;
  radiusKm: number;
}

export type SignalMap = Partial<Record<SignalId, SignalWeight>>;

/** `GET /search-profile` response of the lead API. One profile per user. Dates are ISO strings. */
export interface SearchProfileDTO {
  id: string;
  /** Our user id (`users.id` in the API), not the Firebase uid. */
  userId: string;
  // step 1
  website: string | null;
  filledFromSite: boolean;
  services: ServiceId[];
  otherService: string | null;
  offer: string | null;
  price: PriceRange | null;
  // step 2
  industries: string[];
  pastClients: string[];
  avoid: string[];
  // step 3
  areas: SearchArea[];
  languages: Language[];
  languageOther: string | null;
  // step 4
  signals: SignalMap;
  // step 5
  popularity: PopularityLevel[];
  noChains: boolean;
  // step 6
  channels: OutreachChannel[];
  // step 7
  skipListFile: string | null;
  // progress
  currentStep: OnboardingStep;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface SearchProfile extends Omit<SearchProfileDTO, 'completedAt' | 'createdAt' | 'updatedAt'> {
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

/** `GET /search-profile/exclusions` item — a business to skip. */
export interface ExclusionDTO {
  id: string;
  name: string | null;
  domain: string | null;
  mapsUrl: string | null;
  source: ExclusionSource;
  createdAt: string;
}

export interface Exclusion extends Omit<ExclusionDTO, 'createdAt'> {
  createdAt: Date;
}

export interface ExclusionInput {
  name?: string;
  domain?: string;
  mapsUrl?: string;
  source: ExclusionSource;
}

/** Per-step inputs. Each matches the fields collected on that onboarding screen. */
export interface Step1Input {
  website?: string;
  filledFromSite?: boolean;
  services: ServiceId[];
  otherService?: string;
  offer?: string;
  price?: PriceRange;
}
export interface Step2Input {
  industries: string[];
  pastClients?: string[];
  avoid?: string[];
}
export interface Step3Input {
  areas: SearchArea[];
  languages: Language[];
  languageOther?: string;
}
export interface Step4Input {
  signals: SignalMap;
}
export interface Step5Input {
  popularity: PopularityLevel[];
  noChains: boolean;
}
export interface Step6Input {
  channels: OutreachChannel[];
}
export interface Step7Input {
  skipListFile?: string;
}

export type StepInput =
  | { step: 1; data: Step1Input }
  | { step: 2; data: Step2Input }
  | { step: 3; data: Step3Input }
  | { step: 4; data: Step4Input }
  | { step: 5; data: Step5Input }
  | { step: 6; data: Step6Input }
  | { step: 7; data: Step7Input };
