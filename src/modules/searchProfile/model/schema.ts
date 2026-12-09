import { z } from 'zod';
import {
  EXCLUSION_SOURCES, LANGUAGES, ONBOARDING_STEPS, OUTREACH_CHANNELS,
  POPULARITY_LEVELS, PRICE_RANGES, SERVICE_IDS, SIGNAL_IDS, SIGNAL_WEIGHTS,
} from './types';

const searchAreaSchema = z.object({
  city: z.string().trim().min(1),
  region: z.string().trim().min(1),
  radiusKm: z.number().int().min(1).max(200),
});

const signalMapSchema = z.partialRecord(z.enum(SIGNAL_IDS), z.enum(SIGNAL_WEIGHTS));

const onboardingStepSchema = z.union(ONBOARDING_STEPS.map((s) => z.literal(s)));

/**
 * Validates the lead API's `GET /search-profile` response before mapping. Unknown fields are dropped.
 * The types in `./types` are inferred from the schemas in this file, so a field is declared once, here.
 */
export const searchProfileDTOSchema = z.object({
  id: z.string(),
  /** Our user id (`users.id` in the API), not the Firebase uid. */
  userId: z.string(),
  // step 1
  website: z.string().nullable(),
  filledFromSite: z.boolean(),
  services: z.array(z.enum(SERVICE_IDS)),
  otherService: z.string().nullable(),
  offer: z.string().nullable(),
  price: z.enum(PRICE_RANGES).nullable(),
  // step 2
  industries: z.array(z.string()),
  pastClients: z.array(z.string()),
  avoid: z.array(z.string()),
  // step 3
  areas: z.array(searchAreaSchema),
  languages: z.array(z.enum(LANGUAGES)),
  languageOther: z.string().nullable(),
  // step 4
  signals: signalMapSchema,
  // step 5
  popularity: z.array(z.enum(POPULARITY_LEVELS)),
  noChains: z.boolean(),
  // step 6
  channels: z.array(z.enum(OUTREACH_CHANNELS)),
  // step 7
  skipListFile: z.string().nullable(),
  // progress
  currentStep: onboardingStepSchema,
  completedAt: z.iso.datetime().nullable(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});

export const exclusionDTOSchema = z.object({
  id: z.string(),
  name: z.string().nullable(),
  domain: z.string().nullable(),
  mapsUrl: z.string().nullable(),
  source: z.enum(EXCLUSION_SOURCES),
  createdAt: z.iso.datetime(),
});

export const exclusionListDTOSchema = z.array(exclusionDTOSchema);

/** `POST /search-profile/exclusions/import` response. */
export const addedCountDTOSchema = z.object({ added: z.number().int() });

/** Validates user input per onboarding step. Each matches the fields collected on that screen. */
const step1Schema = z.object({
  website: z.string().trim().max(200).optional(),
  filledFromSite: z.boolean().optional(),
  services: z.array(z.enum(SERVICE_IDS)).min(1, 'Pick at least one service'),
  otherService: z.string().trim().max(200).optional(),
  offer: z.string().trim().max(1000).optional(),
  price: z.enum(PRICE_RANGES).optional(),
});
const step2Schema = z.object({
  industries: z.array(z.string().trim().min(1)).min(1, 'Pick at least one kind of client'),
  pastClients: z.array(z.string().trim()).max(3).optional(),
  avoid: z.array(z.string().trim().min(1)).optional(),
});
const step3Schema = z.object({
  areas: z.array(searchAreaSchema).min(1, 'Add at least one area'),
  languages: z.array(z.enum(LANGUAGES)).min(1, 'Pick a language'),
  languageOther: z.string().trim().max(100).optional(),
});
const step4Schema = z.object({ signals: signalMapSchema });
const step5Schema = z.object({
  popularity: z.array(z.enum(POPULARITY_LEVELS)).min(1, 'Pick at least one popularity level'),
  noChains: z.boolean(),
});
const step6Schema = z.object({
  channels: z.array(z.enum(OUTREACH_CHANNELS)).min(1, 'Pick at least one channel'),
});
const step7Schema = z.object({ skipListFile: z.string().trim().optional() });

export const stepInputSchema = z.discriminatedUnion('step', [
  z.object({ step: z.literal(1), data: step1Schema }),
  z.object({ step: z.literal(2), data: step2Schema }),
  z.object({ step: z.literal(3), data: step3Schema }),
  z.object({ step: z.literal(4), data: step4Schema }),
  z.object({ step: z.literal(5), data: step5Schema }),
  z.object({ step: z.literal(6), data: step6Schema }),
  z.object({ step: z.literal(7), data: step7Schema }),
]);

/** Pasted text or CSV contents for the skip list; the API parses one business per line. */
export const skipListInputSchema = z.object({
  text: z.string().trim().min(1, 'Nothing to add').max(200_000, 'The list is too long'),
  source: z.enum(EXCLUSION_SOURCES),
});
