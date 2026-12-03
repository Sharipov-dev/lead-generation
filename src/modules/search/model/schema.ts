import { Timestamp } from 'firebase-admin/firestore';
import { z } from 'zod';
import { SEARCH_STATUSES } from './types';

const countsSchema = z.object({
  found: z.number().int().min(0),
  kept: z.number().int().min(0),
  enriched: z.number().int().min(0),
  scored: z.number().int().min(0),
  drafted: z.number().int().min(0),
});

const costSchema = z.object({
  placesRequests: z.number().int().min(0),
  aiInputTokens: z.number().int().min(0),
  aiOutputTokens: z.number().int().min(0),
  usd: z.number().min(0),
});

/** Validates the raw `searches/{id}` document before mapping. */
export const searchDTOSchema = z.object({
  userId: z.string(),
  status: z.enum(SEARCH_STATUSES),
  error: z.string().nullable(),
  counts: countsSchema,
  cost: costSchema,
  workerId: z.string().nullable(),
  createdAt: z.instanceof(Timestamp),
  startedAt: z.instanceof(Timestamp).nullable(),
  finishedAt: z.instanceof(Timestamp).nullable(),
  updatedAt: z.instanceof(Timestamp),
});

/** Validates the raw `searches/{id}/candidates/{placeId}` document before mapping. */
export const candidateDTOSchema = z.object({
  placeId: z.string(),
  name: z.string(),
  address: z.string().nullable(),
  website: z.string().nullable(),
  types: z.array(z.string()),
  rating: z.number().nullable(),
  reviewCount: z.number().int().nullable(),
  filterReason: z.string().nullable(),
  contact: z.object({ emails: z.array(z.string()), phones: z.array(z.string()) }).nullable(),
  matchedSignals: z.array(z.string()),
  score: z.number().min(0).max(100).nullable(),
  reason: z.string().nullable(),
  emailDraft: z.object({ subject: z.string(), body: z.string() }).nullable(),
  createdAt: z.instanceof(Timestamp),
  updatedAt: z.instanceof(Timestamp),
});
