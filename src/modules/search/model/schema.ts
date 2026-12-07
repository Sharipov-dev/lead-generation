import { z } from 'zod';
import { RUN_STAGES, SEARCH_RUN_STATUSES, SITE_STATUSES } from './types';

/** Validates lead API responses before mapping. Unknown fields are dropped. */

const count = z.number().int().optional();

export const searchRunDTOSchema = z.object({
  id: z.string(),
  status: z.enum(SEARCH_RUN_STATUSES),
  requested: z.number().int(),
  delivered: z.number().int(),
  progress: z.object({
    stage: z.enum(RUN_STAGES),
    cellsVisited: count,
    cellsSwept: count,
    freeRequests: count,
    placesFound: count,
    placesWithData: count,
    candidates: count,
    sitesAnalyzed: count,
    aiScored: count,
    paidStoppedBy: z.enum(['paid_disabled', 'budget']).optional(),
    unsupportedNiches: z.array(z.string()).optional(),
    unknownAreas: z.array(z.string()).optional(),
  }),
  costUsd: z.string(),
  error: z.string().nullable(),
  createdAt: z.iso.datetime(),
  startedAt: z.iso.datetime().nullable(),
  finishedAt: z.iso.datetime().nullable(),
});

export const searchRunListDTOSchema = z.array(searchRunDTOSchema);

const siteSummarySchema = z.object({
  status: z.enum(SITE_STATUSES),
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
  otherListings: z.array(z.object({ placeId: z.string(), name: z.string().nullable() })),
  /** AI scoring result; null (or absent on older APIs) when the AI did not rate the place */
  ai: z
    .object({
      score: z.number().int().min(0).max(100).nullable(),
      verdict: z.enum(['fit', 'maybe', 'no_fit', 'unknown']),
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
  count: z.number().int().min(1).max(100).optional(),
});

export const runIdSchema = z.uuid();
