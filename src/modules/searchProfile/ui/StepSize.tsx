import { SIZE_OPTIONS } from '../model/catalog';
import { toggleIn } from '../lib/onboardingDraft';
import { SelectCard, SwitchRow, type StepProps } from './OnboardingControls';

/** Step 5 · What size businesses? */
export function StepSize({ draft, update }: StepProps) {
  return (
    <div className="mt-9 flex flex-col gap-[22px]">
      <div role="group" aria-label="Business size" className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-2.5">
        {SIZE_OPTIONS.map((z) => (
          <SelectCard
            key={z.id}
            selected={draft.sizes.includes(z.id)}
            onClick={() => update({ sizes: toggleIn(draft.sizes, z.id) })}
            title={z.title}
            sub={z.sub}
            icon={
              <span aria-hidden="true" className="grid grid-cols-[repeat(3,9px)] gap-1">
                {Array.from({ length: z.dots }, (_, i) => (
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
