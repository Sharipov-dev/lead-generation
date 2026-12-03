import { Timestamp } from 'firebase-admin/firestore';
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
 * Validates the raw Firestore document before mapping. Older documents may still hold the removed
 * `anywhere` / `sizes` fields (dropped by `z.object`) and lack `popularity` (defaults to all levels).
 */
export const searchProfileDTOSchema = z.object({
  userId: z.string(),
  website: z.string().nullable(),
  filledFromSite: z.boolean(),
  services: z.array(z.enum(SERVICE_IDS)),
  otherService: z.string().nullable(),
  offer: z.string().nullable(),
  price: z.enum(PRICE_RANGES).nullable(),
  industries: z.array(z.string()),
  pastClients: z.array(z.string()),
  avoid: z.array(z.string()),
  areas: z.array(searchAreaSchema),
  languages: z.array(z.enum(LANGUAGES)),
  languageOther: z.string().nullable(),
  signals: signalMapSchema,
  popularity: z.array(z.enum(POPULARITY_LEVELS)).default([...POPULARITY_LEVELS]),
  noChains: z.boolean(),
  channels: z.array(z.enum(OUTREACH_CHANNELS)),
  skipListFile: z.string().nullable(),
  currentStep: onboardingStepSchema,
  completedAt: z.instanceof(Timestamp).nullable(),
  createdAt: z.instanceof(Timestamp),
  updatedAt: z.instanceof(Timestamp),
});

export const exclusionDTOSchema = z.object({
  name: z.string().nullable(),
  domain: z.string().nullable(),
  mapsUrl: z.string().nullable(),
  source: z.enum(EXCLUSION_SOURCES),
  createdAt: z.instanceof(Timestamp),
});

/** Validates user input per onboarding step. */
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

export const exclusionInputSchema = z
  .object({
    name: z.string().trim().max(200).optional(),
    domain: z.string().trim().max(200).optional(),
    mapsUrl: z.url().optional(),
    source: z.enum(EXCLUSION_SOURCES),
  })
  .refine((v) => v.name || v.domain || v.mapsUrl, { message: 'Provide a name, domain or Maps link' });
