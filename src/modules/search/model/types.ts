import type { Timestamp } from 'firebase-admin/firestore';

/** Pipeline stages the worker runs, in order. */
export const SEARCH_STAGES = ['discovering', 'filtering', 'enriching', 'scoring', 'drafting'] as const;
export const SEARCH_STATUSES = ['queued', ...SEARCH_STAGES, 'done', 'failed'] as const;
/** A search in one of these states blocks the user from starting another. */
export const ACTIVE_SEARCH_STATUSES = ['queued', ...SEARCH_STAGES] as const;

export type SearchStage = (typeof SEARCH_STAGES)[number];
export type SearchStatus = (typeof SEARCH_STATUSES)[number];

export interface SearchCounts {
  /** Businesses returned by discovery. */
  found: number;
  /** Left after rule filters. */
  kept: number;
  /** Website fetched and parsed. */
  enriched: number;
  /** Scored by AI. */
  scored: number;
  /** Email drafted. */
  drafted: number;
}

export interface SearchCost {
  placesRequests: number;
  aiInputTokens: number;
  aiOutputTokens: number;
  usd: number;
}

/** Firestore document `searches/{searchId}`. Created by the app, processed by the worker. */
export interface SearchDTO {
  userId: string;
  status: SearchStatus;
  error: string | null;
  counts: SearchCounts;
  cost: SearchCost;
  /** Id of the worker process that claimed the search. */
  workerId: string | null;
  createdAt: Timestamp;
  startedAt: Timestamp | null;
  finishedAt: Timestamp | null;
  updatedAt: Timestamp;
}

export interface Search extends Omit<SearchDTO, 'createdAt' | 'startedAt' | 'finishedAt' | 'updatedAt'> {
  id: string;
  createdAt: Date;
  startedAt: Date | null;
  finishedAt: Date | null;
  updatedAt: Date;
}

export interface CandidateContact {
  emails: string[];
  phones: string[];
}

export interface EmailDraft {
  subject: string;
  body: string;
}

/**
 * Firestore document `searches/{searchId}/candidates/{placeId}`.
 *
 * `name`, `address`, `website`, `types`, `rating`, `reviewCount` come from Google Places.
 * Places ToS only allows storing `placeId` long-term; how long we keep these fields
 * must be settled before launch (see docs/architecture/search-pipeline.md).
 * Everything else is derived by us or read from the business's own website.
 */
export interface CandidateDTO {
  placeId: string;
  name: string;
  address: string | null;
  website: string | null;
  types: string[];
  rating: number | null;
  reviewCount: number | null;
  /** Set when a rule filter dropped the business; `null` means it is still in the funnel. */
  filterReason: string | null;
  contact: CandidateContact | null;
  matchedSignals: string[];
  /** 0–100 AI score. */
  score: number | null;
  reason: string | null;
  emailDraft: EmailDraft | null;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface Candidate extends Omit<CandidateDTO, 'createdAt' | 'updatedAt'> {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

/** What discovery writes for a newly found business. */
export type NewCandidate = Pick<
  CandidateDTO,
  'placeId' | 'name' | 'address' | 'website' | 'types' | 'rating' | 'reviewCount'
>;

/** What later stages write onto an existing candidate. */
export type CandidatePatch = { placeId: string } & Partial<
  Pick<CandidateDTO, 'filterReason' | 'contact' | 'matchedSignals' | 'score' | 'reason' | 'emailDraft'>
>;

/** Progress the worker reports while a search runs. */
export interface SearchProgress {
  status?: SearchStage;
  counts?: Partial<SearchCounts>;
  cost?: Partial<SearchCost>;
}

/** A search the worker has taken off the queue. */
export interface ClaimedSearch {
  id: string;
  userId: string;
}
