import { POPULARITY_OPTIONS } from '../model/catalog';
import { toggleIn } from '../lib/onboardingDraft';
import { SelectCard, SwitchRow, type StepProps } from './OnboardingControls';

/** Step 5 · How well known should they be? (Google reviews vs. similar businesses in the same city) */
export function StepPopularity({ draft, update }: StepProps) {
  return (
    <div className="mt-9 flex flex-col gap-[22px]">
      <div role="group" aria-label="Popularity" className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-2.5">
        {POPULARITY_OPTIONS.map((p) => (
          <SelectCard
            key={p.id}
            selected={draft.popularity.includes(p.id)}
            onClick={() => update({ popularity: toggleIn(draft.popularity, p.id) })}
            title={p.title}
            sub={p.sub}
            icon={
              <span aria-hidden="true" className="grid grid-cols-[repeat(3,9px)] gap-1">
                {Array.from({ length: p.dots }, (_, i) => (
                  <span key={i} className="h-[9px] w-[9px] rounded-full bg-ls-plum" />
                ))}
              </span>
            }
          />
        ))}
      </div>
      <SwitchRow
        title="Exclude chains & franchises"
        sub="Decisions there are made at head office."
        checked={draft.noChains}
        onChange={(noChains) => update({ noChains })}
      />
    </div>
  );
}
