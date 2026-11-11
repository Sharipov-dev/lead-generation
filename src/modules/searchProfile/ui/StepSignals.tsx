import { SERVICE_OPTIONS, SIGNAL_OPTIONS } from '../model/catalog';
import { resolveSignals } from '../lib/onboardingDraft';
import { Notice, type StepProps } from './OnboardingControls';
import type { SignalWeight } from '../model/types';

const WEIGHTS: { id: SignalWeight; label: string; on: string }[] = [
  { id: 'must', label: 'Must have', on: 'bg-ls-plum text-white' },
  { id: 'nice', label: 'Nice to have', on: 'bg-ls-ink text-ls-paper' },
  { id: 'ignore', label: 'Ignore', on: 'bg-white text-ls-ink' },
];

const ROW_STYLES: Record<SignalWeight, string> = {
  must: 'bg-white border-[rgba(74,44,79,0.35)]',
  nice: 'bg-ls-surface border-ls-line',
  ignore: 'bg-transparent border-ls-rule',
};

/** Step 4 · What makes a business a good fit? */
export function StepSignals({ draft, update }: StepProps) {
  const signals = resolveSignals(draft.services, draft.signals);

  // Show trade signals to trades, digital ones to digital services, both when unclear.
  const groups = draft.services.map((id) => (id === 'other' ? null : SERVICE_OPTIONS.find((s) => s.id === id)?.group));
  const unclear = groups.length === 0 || groups.includes(null);
  const wantTrade = unclear || groups.includes('trade');
  const wantDigital = unclear || groups.includes('digital');

  const rows = SIGNAL_OPTIONS.filter(
    (s) =>
      s.kind === 'both' ||
      (s.kind === 'trade' && wantTrade) ||
      (s.kind === 'digital' && wantDigital) ||
      signals[s.id] !== 'ignore',
  );
  const noMust = rows.every((s) => signals[s.id] !== 'must');

  return (
    <div className="mt-8 flex flex-col gap-2.5">
      {noMust && (
        <div className="mb-1.5">
          <Notice tone="warn">Without a must-have, you&apos;ll get more leads but they&apos;ll be less targeted.</Notice>
        </div>
      )}
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {rows.map((s) => {
          const value = signals[s.id];
          return (
            <li
              key={s.id}
              className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 rounded-[10px] border py-3 pr-3 pl-4 ${ROW_STYLES[value]}`}
            >
              <div className="min-w-0 flex-[1_1_250px]">
                <div className={`text-[15px] tracking-[-0.01em] ${value === 'ignore' ? 'text-ls-muted' : 'text-ls-ink'}`}>
                  {s.label}
                </div>
                <div className="mt-[3px] text-[12.5px] leading-[1.45] text-ls-muted">{s.desc}</div>
              </div>
              <div role="radiogroup" aria-label={s.label} className="inline-flex flex-none gap-0.5 rounded-full bg-ls-seg p-[3px]">
                {WEIGHTS.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    role="radio"
                    aria-checked={value === w.id}
                    onClick={() => update({ signals: { ...draft.signals, [s.id]: w.id } })}
                    className={`min-h-8 cursor-pointer rounded-full border-0 px-3 text-xs font-medium whitespace-nowrap ${
                      value === w.id ? w.on : 'bg-transparent text-[#443D46]'
                    }`}
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
