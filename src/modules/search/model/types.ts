import type { z } from 'zod';
import type {
  foundPlaceSchema, placeQuotaDTOSchema, searchRunDTOSchema, startSearchRunInputSchema,
} from './schema';

/**
 * Search runs of the lead API (`/search-runs`). Shapes mirror the API's
 * `src/modules/search/dto/search-run.response.ts`; dates arrive as ISO strings.
 * The DTO types are inferred from the Zod schemas in `./schema`: add or change fields there.
 */

export const SEARCH_RUN_STATUSES = ['queued', 'running', 'done', 'exhausted', 'failed'] as const;
/** A run in one of these states blocks the user from starting another (API answers 409). */
export const ACTIVE_RUN_STATUSES = ['queued', 'running'] as const;
/** Pipeline stages the API reports in `progress.stage`, in order. */
export const RUN_STAGES = ['queued', 'coverage', 'enrichment', 'selection', 'sites', 'scoring', 'delivery', 'done'] as const;

export type SearchRunStatus = (typeof SEARCH_RUN_STATUSES)[number];
export type RunStage = (typeof RUN_STAGES)[number];

export type SearchRunDTO = z.infer<typeof searchRunDTOSchema>;

export interface SearchRun extends Omit<SearchRunDTO, 'createdAt' | 'startedAt' | 'finishedAt'> {
  createdAt: Date;
  startedAt: Date | null;
  finishedAt: Date | null;
}

/**
 * A business delivered by a run (`GET /search-runs/:id/places`). Name, address, rating etc. are
 * Google Places content served by the API; the app shows them and does not store them.
 */
export type FoundPlace = z.infer<typeof foundPlaceSchema>;

export type AiResult = NonNullable<FoundPlace['ai']>;

export type PlaceQuotaDTO = z.infer<typeof placeQuotaDTOSchema>;

export interface PlaceQuota extends Omit<PlaceQuotaDTO, 'periodStart'> {
  periodStart: Date;
}

export type StartSearchRunInput = z.infer<typeof startSearchRunInputSchema>;
