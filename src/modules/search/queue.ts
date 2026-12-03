/**
 * Worker entry point to the search module. Runs in a plain Node process
 * (`tsx --conditions=react-server`), so it must not pull in Next.js runtime code:
 * no server actions, `next/cache`, `next/navigation` or `requireSession` here.
 * Queue functions take no `userId` and do no ownership checks — never use them from the app.
 */
export {
  claimNextSearch, reportProgress, completeSearch, failSearch, addCandidates, updateCandidates,
} from './api/searchQueue.api';
export { SEARCH_STAGES } from './model/types';
export type {
  ClaimedSearch, SearchStage, SearchProgress, SearchCounts, SearchCost,
  NewCandidate, CandidatePatch, CandidateContact, EmailDraft,
} from './model/types';
