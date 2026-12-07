/**
 * Search runs of the lead API (`/search-runs`). Shapes mirror the API's
 * `src/modules/search/dto/search-run.response.ts`; dates arrive as ISO strings.
 */

export const SEARCH_RUN_STATUSES = ['queued', 'running', 'done', 'exhausted', 'failed'] as const;
/** A run in one of these states blocks the user from starting another (API answers 409). */
export const ACTIVE_RUN_STATUSES = ['queued', 'running'] as const;
/** Pipeline stages the API reports in `progress.stage`, in order. */
export const RUN_STAGES = ['queued', 'coverage', 'enrichment', 'selection', 'sites', 'scoring', 'delivery', 'done'] as const;
export const SITE_STATUSES = ['ok', 'thin', 'unreachable', 'blocked', 'disallowed'] as const;

export type SearchRunStatus = (typeof SEARCH_RUN_STATUSES)[number];
export type RunStage = (typeof RUN_STAGES)[number];
export type SiteStatus = (typeof SITE_STATUSES)[number];

export interface RunProgress {
  stage: RunStage;
  cellsVisited?: number;
  cellsSwept?: number;
  freeRequests?: number;
  placesFound?: number;
  placesWithData?: number;
  candidates?: number;
  sitesAnalyzed?: number;
  aiScored?: number;
  /** Why paid Places data stopped: disabled on the server, or the per-run budget ran out. */
  paidStoppedBy?: 'paid_disabled' | 'budget';
  unsupportedNiches?: string[];
  unknownAreas?: string[];
}

export interface SearchRunDTO {
  id: string;
  status: SearchRunStatus;
  /** Businesses asked for (capped by the monthly quota). */
  requested: number;
  /** Businesses delivered so far. */
  delivered: number;
  progress: RunProgress;
  /** Estimated Google spend, USD, as a decimal string. */
  costUsd: string;
  error: string | null;
  createdAt: string;
  startedAt: string | null;
  finishedAt: string | null;
}

export interface SearchRun extends Omit<SearchRunDTO, 'createdAt' | 'startedAt' | 'finishedAt'> {
  createdAt: Date;
  startedAt: Date | null;
  finishedAt: Date | null;
}

/** What the API learned from the business's own website. */
export interface SiteSummary {
  status: SiteStatus;
  platform: string | null;
  emails: string[];
  socials: Record<string, string>;
  bookingTools: string[];
  adPixels: string[];
  hasVideo: boolean;
  mobileReady: boolean | null;
  footerYear: number | null;
}

/**
 * A business delivered by a run (`GET /search-runs/:id/places`). Name, address, rating etc. are
 * Google Places content served by the API; the app shows them and does not store them.
 */
export interface FoundPlace {
  placeId: string;
  name: string | null;
  address: string | null;
  lat: number | null;
  lng: number | null;
  primaryType: string | null;
  phone: string | null;
  website: string | null;
  rating: number | null;
  userRatingCount: number | null;
  mapsUri: string | null;
  site: SiteSummary | null;
  /** Other Google listings of the same business (e.g. its practitioners). */
  otherListings: { placeId: string; name: string | null }[];
  ai: AiResult | null;
}

export type AiVerdict = 'fit' | 'maybe' | 'no_fit' | 'unknown';

export interface AiResult {
  /** 0–100; null when the model could not tell */
  score: number | null;
  verdict: AiVerdict;
  /** why it fits, each grounded in a fact about the place */
  reasons: string[];
}

export interface PlaceQuotaDTO {
  monthlyLimit: number;
  used: number;
  remaining: number;
  periodStart: string;
}

export interface PlaceQuota extends Omit<PlaceQuotaDTO, 'periodStart'> {
  periodStart: Date;
}

export interface StartSearchRunInput {
  /** Businesses to find (1–100); the API defaults to 20 or what is left of the quota. */
  count?: number;
}
