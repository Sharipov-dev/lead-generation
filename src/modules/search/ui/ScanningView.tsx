'use client';

import { useEffect, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/shared/config/routes';
import { formatCount } from '@/shared/lib/formatCount';
import { joinList } from '@/shared/lib/joinList';
import { ScoutFrame } from '@/shared/ui/ScoutFrame';
import { getSearchRunAction, startSearchRunAction } from '../api/search.actions';
import { hasLeads, isActiveRun, runProgress, STAGE_LABELS } from '../lib/describeRun';
import type { SearchRun } from '../model/types';
import { ArrowRightIcon, Dot } from './icons';
import { ScanMap, type ScanArea } from './ScanMap';
import { StageList } from './StageList';
import { errorNoticeClass, outlineButtonClass, primaryButtonClass, warningNoticeClass } from './styles';

const POLL_MS = 1500;
/** Pause on 100% before opening the lead table, so the finished state is visible. */
const OPEN_LEADS_DELAY_MS = 1200;

interface ScanningViewProps {
  initialRun: SearchRun;
  /** Areas from the search profile, for the title and the map. */
  areas: ScanArea[];
}

function fmtKm(km: number): string {
  return Number.isInteger(km) ? String(km) : km.toFixed(1);
}

/** Re-reads the run (through a server action) every 1.5 s while it is queued or running. */
function useLiveRun(initialRun: SearchRun) {
  const [run, setRun] = useState(initialRun);
  const [offline, setOffline] = useState(false);
  const [retryTick, setRetryTick] = useState(0);

  useEffect(() => {
    if (!isActiveRun(run)) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      try {
        const next = await getSearchRunAction(run.id);
        if (cancelled) return;
        setOffline(false);
        if (next) setRun(next);
        else setRetryTick((t) => t + 1);
      } catch {
        if (cancelled) return;
        setOffline(true);
        setRetryTick((t) => t + 1);
      }
    }, POLL_MS);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [run, retryTick]);

  return { run, offline };
}

/** Desktop: the dark column with the pipeline steps and the run's lead count. */
function ProgressAside({ run }: { run: SearchRun }) {
  return (
    <aside
      aria-label="Search progress"
      className="sticky top-3 hidden min-h-[calc(100vh-24px)] flex-[0_0_420px] flex-col gap-[18px] rounded-[14px] bg-ls-ink p-6 text-ls-paper lg:flex"
    >
      <div className="flex items-center justify-between gap-2.5 font-ls-mono text-[10.5px] text-ls-panel-faint">
        <span>/ search steps</span>
        <span>
          found <span className="text-ls-paper">{formatCount(run.progress.placesFound)}</span>
        </span>
      </div>
      <StageList run={run} />
      <div className="mt-auto rounded-[10px] bg-ls-paper p-4 text-ls-ink">
        <div className="flex items-center justify-between gap-2">
          <span className="font-ls-mono text-[11px] text-ls-muted">Leads in this search</span>
          <span className="rounded-full border border-ls-pill px-[7px] py-0.5 font-ls-mono text-[10px] tracking-[0.06em] text-ls-muted">
            QUOTA
          </span>
        </div>
        <div className="mt-2.5 text-[40px] leading-none font-light tracking-[-0.05em]">
          {formatCount(run.delivered)} <span className="text-ls-soft">/ {formatCount(run.requested)}</span>
        </div>
        <div className="mt-1.5 text-[12.5px] text-ls-muted">Only delivered businesses count toward your monthly quota.</div>
      </div>
    </aside>
  );
}

/**
 * Scanning screen: polls `GET /search-runs/:id` (through a server action) every 1.5 s while the run
 * is queued or running, then opens the lead table. Failed runs stay here with a retry.
 */
export function ScanningView({ initialRun, areas }: ScanningViewProps) {
  const router = useRouter();
  const { run, offline } = useLiveRun(initialRun);
  const [startError, setStartError] = useState<string | null>(null);
  const [starting, startTransition] = useTransition();

  const active = isActiveRun(run);
  const finished = hasLeads(run);
  const failed = run.status === 'failed';

  useEffect(() => {
    if (!hasLeads(run)) return;
    const timer = setTimeout(() => router.push(ROUTES.searchRunLeads(run.id)), OPEN_LEADS_DELAY_MS);
    return () => clearTimeout(timer);
  }, [run, router]);

  function retry() {
    setStartError(null);
    startTransition(async () => {
      const result = await startSearchRunAction();
      if (result.ok) router.push(ROUTES.searchRun(result.runId));
      else setStartError(result.message);
    });
  }

  const place = areas[0]?.name ?? 'your area';
  const progress = runProgress(run);
  const pct = Math.round(progress * 100);
  const { unknownAreas = [], unsupportedNiches = [], radiusKm } = run.progress;
  // the search grows from the centre: draw the circles as far as it has got
  const mapAreas = active && radiusKm ? areas.map((a) => ({ ...a, radiusKm: Math.min(a.radiusKm, radiusKm) })) : areas;
  const searching = run.progress.stage === 'coverage' || run.progress.stage === 'enrichment';

  const title = failed
    ? ['Search', 'stopped']
    : finished
      ? ['Found', 'your leads']
      : ['Scanning', `${place}…`];

  const hint = failed
    ? 'Something went wrong while searching. Try again in a moment.'
    : run.status === 'exhausted'
      ? `The area ran out of matching businesses: we found ${formatCount(run.delivered)} of the ${formatCount(run.requested)} you asked for.`
      : finished
        ? 'Ranked from best fit down — your lead table is ready.'
        : searching && radiusKm
          ? `Searching within ${fmtKm(radiusKm)} km of ${place}, nearest first. We widen the circle only if there aren't enough good matches.`
          : `${STAGE_LABELS[run.progress.stage]}… We look up every matching business and check its website and reviews.`;

  return (
    <ScoutFrame
      logoHref={ROUTES.dashboard}
      aside={<ProgressAside run={run} />}
      topRight={
        <span className="inline-flex items-center gap-[7px] font-ls-mono text-[11px] text-ls-muted" role="status">
          <Dot pulse={active} />
          {offline ? 'Reconnecting…' : active ? 'Live' : failed ? 'Stopped' : 'Finished'}
        </span>
      }
    >
      <span className="inline-flex items-center gap-[7px] font-ls-mono text-[11.5px] text-ls-muted">
        <Dot pulse={active} />/ lead search
      </span>
      <h1 aria-live="polite" className="mt-[18px] text-[clamp(34px,3.6vw,52px)] leading-[1.02] font-normal tracking-[-0.05em]">
        {title[0]} <span className="text-ls-soft">{title[1]}</span>
      </h1>
      <p className="mt-3.5 max-w-[520px] text-[15px] leading-[1.55] text-ls-muted">{hint}</p>

      <div
        role="progressbar"
        aria-label="Search progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        className="mt-[26px] h-1 overflow-hidden rounded-full bg-ls-rule"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-700 motion-reduce:transition-none ${failed ? 'bg-ls-disabled' : 'bg-ls-plum'}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <dl className="mt-[22px] mb-0 grid grid-cols-3 gap-4">
        {[
          { label: 'FOUND', value: run.progress.placesFound },
          { label: 'MATCHING', value: run.progress.candidates, accent: true },
          { label: 'LEADS READY', value: run.delivered },
        ].map((s) => (
          <div key={s.label} className="border-t border-ls-pill pt-3">
            <dt className="font-ls-mono text-[10.5px] tracking-[0.06em] text-ls-muted">{s.label}</dt>
            <dd className={`m-0 mt-2 text-[clamp(28px,3vw,40px)] leading-none font-light tracking-[-0.05em] ${s.accent ? 'text-ls-plum' : ''}`}>
              {formatCount(s.value)}
            </dd>
          </div>
        ))}
      </dl>

      <ScanMap areas={mapAreas} progress={failed ? 0 : progress} showHot={finished || ['scoring', 'delivery', 'done'].includes(run.progress.stage)} />

      <div className="mt-4 rounded-xl bg-ls-ink px-3.5 py-1.5 lg:hidden">
        <StageList run={run} />
      </div>

      {(unknownAreas.length > 0 || unsupportedNiches.length > 0) && (
        <div className="mt-4 flex flex-col gap-2">
          {unknownAreas.length > 0 && (
            <div role="status" className={warningNoticeClass}>
              We couldn&apos;t find {joinList(unknownAreas)} on the map, so we skipped {unknownAreas.length === 1 ? 'it' : 'them'}.
            </div>
          )}
          {unsupportedNiches.length > 0 && (
            <div role="status" className={warningNoticeClass}>
              We can&apos;t search for {joinList(unsupportedNiches)} yet, so {unsupportedNiches.length === 1 ? 'it was' : 'they were'} left out.
            </div>
          )}
        </div>
      )}

      {startError && (
        <div role="alert" className={`mt-4 ${errorNoticeClass}`}>
          {startError}
        </div>
      )}

      <div className="mt-[22px] flex flex-wrap gap-2">
        {finished && (
          <Link href={ROUTES.searchRunLeads(run.id)} className={primaryButtonClass}>
            Open my leads
            <ArrowRightIcon />
          </Link>
        )}
        {failed && (
          <button type="button" onClick={retry} disabled={starting} className={primaryButtonClass}>
            {starting ? 'Starting…' : 'Try again'}
            <ArrowRightIcon />
          </button>
        )}
        {!finished && (
          <Link href={ROUTES.dashboard} className={outlineButtonClass}>
            {failed ? 'Back to dashboard' : 'Keep searching in the background'}
          </Link>
        )}
      </div>
    </ScoutFrame>
  );
}
