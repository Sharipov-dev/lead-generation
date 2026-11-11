import { ChevronUpIcon, Dot } from './OnboardingIcons';
import type { ProfileRow } from '../lib/describeProfile';
import type { OnboardingScreen } from '../lib/onboardingDraft';

function Rows({ rows, screen, compact }: { rows: ProfileRow[]; screen: OnboardingScreen; compact: boolean }) {
  return (
    <dl className="m-0">
      {rows.map((r) => (
        <div
          key={r.label}
          className={`grid gap-3 border-b border-ls-panel-line ${
            compact ? 'grid-cols-[96px_minmax(0,1fr)] py-[9px]' : '-mx-2.5 grid-cols-[104px_minmax(0,1fr)] rounded px-2.5 py-[9px]'
          } ${!compact && r.step === screen ? 'bg-[rgba(154,107,163,0.12)]' : ''}`}
        >
          <dt className="pt-0.5 font-ls-mono text-[10px] tracking-[0.06em] text-ls-panel-label">{r.label}</dt>
          <dd className={`m-0 leading-[1.45] ${compact ? 'text-[13px]' : 'text-[13.5px]'} ${r.value ? 'text-ls-paper' : 'text-ls-panel-empty'}`}>
            {r.value || '—'}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Desktop: the dark "Your search profile" column that updates as the user answers. */
export function ProfileAside({ rows, screen }: { rows: ProfileRow[]; screen: OnboardingScreen }) {
  return (
    <aside
      aria-label="Your search profile"
      className="sticky top-3 hidden min-h-[calc(100vh-24px)] flex-[0_0_420px] flex-col gap-[18px] rounded-[14px] bg-ls-ink p-6 text-ls-paper lg:flex"
    >
      <div className="flex items-center justify-between gap-2.5 font-ls-mono text-[10.5px] text-ls-panel-faint">
        <span>/ your search profile</span>
        <span className="inline-flex items-center gap-1.5">
          <Dot pulse />
          updates as you answer
        </span>
      </div>
      <Rows rows={rows} screen={screen} compact={false} />
    </aside>
  );
}

/** Mobile: collapsed bar above the footer buttons that opens the same profile as a sheet. */
export function ProfileSheet({
  rows, screen, open, onToggle,
}: { rows: ProfileRow[]; screen: OnboardingScreen; open: boolean; onToggle: () => void }) {
  const filled = rows.filter((r) => r.value).length;

  return (
    <div className="px-2.5 pt-2.5 lg:hidden">
      {open && (
        <div id="ob-profile-sheet" className="max-h-[46vh] overflow-auto rounded-t-xl bg-ls-ink px-4 pt-1.5 pb-2.5 text-ls-paper">
          <Rows rows={rows} screen={screen} compact />
        </div>
      )}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="ob-profile-sheet"
        className={`flex min-h-12 w-full cursor-pointer items-center justify-between gap-2.5 border-0 bg-ls-ink px-3.5 text-[13px] font-medium text-ls-paper ${
          open ? 'rounded-b-xl' : 'rounded-xl'
        }`}
      >
        <span className="inline-flex min-w-0 items-center gap-2">
          <Dot />
          Your search profile
          <span className="font-ls-mono text-[10.5px] font-normal text-ls-panel-label">
            {filled}/{rows.length}
          </span>
        </span>
        <ChevronUpIcon size={14} className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}
