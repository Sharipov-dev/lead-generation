import { z } from 'zod';
import { RUN_STAGES, SEARCH_RUN_STATUSES } from './types';

/**
 * Validates lead API responses before mapping; unknown fields are dropped. The DTO types in
 * `./types` are inferred from these schemas, so a field is declared once, here.
 */

const count = z.number().int().optional();

export const searchRunDTOSchema = z.object({
  id: z.string(),
  status: z.enum(SEARCH_RUN_STATUSES),
  /** Businesses asked for (capped by the monthly quota). */
  requested: z.number().int(),
  /** Businesses delivered so far. */
  delivered: z.number().int(),
  progress: z.object({
    stage: z.enum(RUN_STAGES),
    /** radius the search has grown to, km: it goes from the centre out and stops once it has enough */
    radiusKm: z.number().positive().optional(),
    cellsVisited: count,
    cellsSwept: count,
    freeRequests: count,
    placesFound: count,
    placesWithData: count,
    candidates: count,
    sitesAnalyzed: count,
    aiScored: count,
    /** Why paid Places data stopped: disabled on the server, the per-run budget ran out, or the monthly cap was hit. */
    paidStoppedBy: z.enum(['paid_disabled', 'budget', 'monthly_cap']).optional(),
    unsupportedNiches: z.array(z.string()).optional(),
    unknownAreas: z.array(z.string()).optional(),
  }),
  /** Estimated Google spend, USD, as a decimal string. */
  costUsd: z.string(),
  error: z.string().nullable(),
  createdAt: z.iso.datetime(),
  startedAt: z.iso.datetime().nullable(),
  finishedAt: z.iso.datetime().nullable(),
});

export const searchRunListDTOSchema = z.array(searchRunDTOSchema);

/** What the API learned from the business's own website. */
const siteSummarySchema = z.object({
  status: z.enum(['ok', 'thin', 'unreachable', 'blocked', 'disallowed']),
  platform: z.string().nullable(),
  emails: z.array(z.string()),
  socials: z.record(z.string(), z.string()),
  bookingTools: z.array(z.string()),
  adPixels: z.array(z.string()),
  hasVideo: z.boolean(),
  mobileReady: z.boolean().nullable(),
  footerYear: z.number().int().nullable(),
});

export const foundPlaceSchema = z.object({
  placeId: z.string(),
  name: z.string().nullable(),
  address: z.string().nullable(),
  lat: z.number().nullable(),
  lng: z.number().nullable(),
  primaryType: z.string().nullable(),
  phone: z.string().nullable(),
  website: z.string().nullable(),
  rating: z.number().nullable(),
  userRatingCount: z.number().int().nullable(),
  mapsUri: z.string().nullable(),
  site: siteSummarySchema.nullable(),
  /** Other Google listings of the same business (e.g. its practitioners). */
  otherListings: z.array(z.object({ placeId: z.string(), name: z.string().nullable() })),
  /** AI scoring result; null (or absent on older APIs) when the AI did not rate the place */
  ai: z
    .object({
      /** 0–100; null when the model could not tell */
      score: z.number().int().min(0).max(100).nullable(),
      verdict: z.enum(['fit', 'maybe', 'no_fit', 'unknown']),
      /** why it fits, each grounded in a fact about the place */
      reasons: z.array(z.string()),
    })
    .nullable()
    .default(null),
});

export const foundPlaceListSchema = z.array(foundPlaceSchema);

export const placeQuotaDTOSchema = z.object({
  monthlyLimit: z.number().int(),
  used: z.number().int(),
  remaining: z.number().int(),
  periodStart: z.iso.datetime(),
});

export const startSearchRunInputSchema = z.object({
  /** Businesses to find (1–100); the API defaults to 20 or what is left of the quota. */
  count: z.number().int().min(1).max(100).optional(),
});

export const runIdSchema = z.uuid();
