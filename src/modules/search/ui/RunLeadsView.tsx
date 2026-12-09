import Link from 'next/link';
import { ROUTES } from '@/shared/config/routes';
import { formatCount } from '@/shared/lib/formatCount';
import { formatDate } from '@/shared/lib/formatDate';
import { joinList } from '@/shared/lib/joinList';
import type { FoundPlace, SearchRun } from '../model/types';
import { RunLeadsTable } from './RunLeadsTable';
import { smallOutlineButtonClass, warningNoticeClass } from './styles';

interface RunLeadsViewProps {
  run: SearchRun;
  places: FoundPlace[];
  /** From the search profile, for the title line. */
  areaNames: string[];
  industries: string[];
}

/** Lead table screen of a finished run (design: Leads). */
export function RunLeadsView({ run, places, areaNames, industries }: RunLeadsViewProps) {
  const where = joinList(areaNames) || 'your area';
  const title = `${industries.length ? industries.join(' & ') : 'Local businesses'} · ${where}`;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-ls-mono text-[11.5px] text-ls-muted">/ leads · {formatDate(run.createdAt)}</span>
          <h1 className="mt-4 text-[clamp(34px,3.6vw,52px)] leading-[1.02] font-normal tracking-[-0.05em]">
            Your <span className="text-ls-soft">leads</span>
          </h1>
          <p className="mt-3 text-[15px] text-ls-muted">
            {formatCount(places.length)} businesses in {where}, best fit first.
          </p>
        </div>
        <Link href={ROUTES.dashboard} className={smallOutlineButtonClass}>
          Back to dashboard
        </Link>
      </div>

      {run.status === 'exhausted' && (
        <div role="status" className={`mt-5 ${warningNoticeClass}`}>
          Your area ran out of matching businesses: we found {run.delivered} of the {run.requested} you asked for. Try a
          larger radius or more industries.
        </div>
      )}

      <RunLeadsTable title={title} places={places} />
    </div>
  );
}
