import { formatCount } from '@/shared/lib/formatCount';
import { stageSteps, type StageState } from '../lib/describeRun';
import type { RunStage, SearchRun } from '../model/types';
import { CheckIcon, Dot } from './icons';

/** Count shown next to each pipeline step. */
function stageCount(run: SearchRun, stage: RunStage): number | undefined {
  const p = run.progress;
  switch (stage) {
    case 'coverage': return p.placesFound;
    case 'enrichment': return p.placesWithData;
    case 'selection': return p.candidates;
    case 'sites': return p.sitesAnalyzed;
    case 'scoring': return p.aiScored;
    case 'delivery': return run.delivered || undefined;
    default: return undefined;
  }
}

function StageIcon({ state }: { state: StageState }) {
  if (state === 'done') {
    return (
      <span className="grid size-[18px] place-items-center rounded-full bg-ls-orchid text-ls-ink">
        <CheckIcon size={10} />
      </span>
    );
  }
  if (state === 'active') {
    return (
      <span className="grid size-[18px] place-items-center rounded-full border border-ls-orchid">
        <Dot pulse />
      </span>
    );
  }
  return <span className="block size-[18px] rounded-full border border-[#33293A]" />;
}

/** The pipeline as a dark list (desktop column and, on phones, under the map). */
export function StageList({ run }: { run: SearchRun }) {
  return (
    <ol aria-label="Search steps" className="m-0 list-none p-0">
      {stageSteps(run).map((s) => {
        const count = stageCount(run, s.stage);
        return (
          <li
            key={s.stage}
            className="grid grid-cols-[18px_minmax(0,1fr)_auto] items-center gap-3 border-b border-ls-panel-line px-1 py-[11px]"
          >
            <StageIcon state={s.state} />
            <span className={`text-[13.5px] tracking-[-0.01em] ${s.state === 'pending' ? 'text-ls-panel-empty' : 'text-ls-paper'}`}>
              {s.label}
            </span>
            <span className="font-ls-mono text-[10.5px] text-ls-panel-label">{count !== undefined ? formatCount(count) : ''}</span>
          </li>
        );
      })}
    </ol>
  );
}
