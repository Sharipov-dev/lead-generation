import type { z } from 'zod';
import type { exclusionDTOSchema, searchProfileDTOSchema, stepInputSchema } from './schema';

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

/** `GET /search-profile` response of the lead API. One profile per user. Dates are ISO strings. */
export type SearchProfileDTO = z.infer<typeof searchProfileDTOSchema>;
export type SearchArea = SearchProfileDTO['areas'][number];
export type SignalMap = SearchProfileDTO['signals'];

export interface SearchProfile extends Omit<SearchProfileDTO, 'completedAt' | 'createdAt' | 'updatedAt'> {
  completedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

/** `GET /search-profile/exclusions` item — a business to skip. */
export type ExclusionDTO = z.infer<typeof exclusionDTOSchema>;

export interface Exclusion extends Omit<ExclusionDTO, 'createdAt'> {
  createdAt: Date;
}

/** `PATCH /search-profile` body: the answers of one onboarding step, as `{ step, data }`. */
export type StepInput = z.infer<typeof stepInputSchema>;
