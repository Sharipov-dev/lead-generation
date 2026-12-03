import { ACTIVE_RUN_STATUSES, RUN_STAGES, type RunStage, type SearchRun, type SearchRunStatus } from '../model/types';

const activeStatuses: readonly SearchRunStatus[] = ACTIVE_RUN_STATUSES;

export function isActiveRun(run: Pick<SearchRun, 'status'>): boolean {
  return activeStatuses.includes(run.status);
}

/** Finished with places to show (`exhausted` = the area ran out before reaching `requested`). */
export function hasLeads(run: Pick<SearchRun, 'status'>): boolean {
  return run.status === 'done' || run.status === 'exhausted';
}

/** What each pipeline stage does, in the user's words. */
export const STAGE_LABELS: Record<RunStage, string> = {
  queued: 'Waiting to start',
  coverage: 'Finding businesses in your area',
  enrichment: 'Getting business details',
  selection: 'Applying your filters',
  sites: 'Checking their websites',
  scoring: 'Ranking the best fits',
  delivery: 'Preparing your lead table',
  done: 'Done',
};

/** Rough share of the work done when a stage starts (the API reports stages, not a percentage). */
const STAGE_PROGRESS: Record<RunStage, number> = {
  queued: 0.03,
  coverage: 0.12,
  enrichment: 0.4,
  selection: 0.52,
  sites: 0.62,
  scoring: 0.8,
  delivery: 0.92,
  done: 1,
};

/** 0–1 progress for the bar. Finished runs are complete whatever stage they stopped at. */
export function runProgress(run: Pick<SearchRun, 'status' | 'progress'>): number {
  if (!isActiveRun(run)) return 1;
  return STAGE_PROGRESS[run.progress.stage];
}

export type StageState = 'done' | 'active' | 'pending';

/** The visible pipeline steps (without the `queued` / `done` bookends) and where the run is. */
export function stageSteps(run: Pick<SearchRun, 'status' | 'progress'>): { stage: RunStage; label: string; state: StageState }[] {
  const current = RUN_STAGES.indexOf(run.progress.stage);
  const finished = run.status === 'done' || run.status === 'exhausted';

  return RUN_STAGES.filter((s) => s !== 'queued' && s !== 'done').map((stage) => {
    const index = RUN_STAGES.indexOf(stage);
    const state: StageState = finished || index < current ? 'done' : index === current && run.status !== 'failed' ? 'active' : 'pending';
    return { stage, label: STAGE_LABELS[stage], state };
  });
}

export const STATUS_LABELS: Record<SearchRunStatus, string> = {
  queued: 'Queued',
  running: 'Running',
  done: 'Done',
  exhausted: 'Area exhausted',
  failed: 'Failed',
};

export function joinList(items: readonly string[], word = 'and'): string {
  if (items.length <= 1) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} ${word} ${items[items.length - 1]}`;
}
