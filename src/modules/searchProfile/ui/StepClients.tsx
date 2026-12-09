import { inputClass } from '@/shared/ui/styles';
import { AVOID_DEFAULTS, INDUSTRY_CATEGORIES, INDUSTRY_SUGGESTIONS } from '../model/catalog';
import { toggleIn } from '../lib/onboardingDraft';
import { CloseIcon, SparkIcon } from './OnboardingIcons';
import { Chip, FieldLabel, Hint, type StepProps } from './OnboardingControls';
import { SearchPicker } from './SearchPicker';

/** Step 2 · Who are your ideal clients? */
export function StepClients({ draft, update }: StepProps) {
  const suggestions = [...new Set(draft.services.flatMap((s) => INDUSTRY_SUGGESTIONS[s] ?? []))].slice(0, 6);
  const avoidChips = [...AVOID_DEFAULTS, ...draft.avoid.filter((a) => !AVOID_DEFAULTS.includes(a))];

  const addIndustry = (label: string) =>
    update({ industries: draft.industries.includes(label) ? draft.industries : [...draft.industries, label] });

  const setPast = (index: number, value: string) =>
    update({ pastClients: draft.pastClients.map((p, i) => (i === index ? value : p)) });

  return (
    <div className="mt-9 flex flex-col gap-8">
      <div>
        <FieldLabel>Which industries do you work with?</FieldLabel>

        {suggestions.length > 0 ? (
          <>
            <div className="mb-2.5 inline-flex items-center gap-1.5 font-ls-mono text-[11px] tracking-[0.04em] text-ls-muted">
              <SparkIcon size={10} />
              Suggested for you
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((x) => {
                const selected = draft.industries.includes(x);
                return (
                  <Chip key={x} selected={selected} onClick={() => update({ industries: toggleIn(draft.industries, x) })}>
                    {selected ? '✓' : '+'} {x}
                  </Chip>
                );
              })}
            </div>
          </>
        ) : (
          <p className="m-0 rounded-lg border border-dashed border-[#BFC3B5] bg-ls-surface px-3.5 py-[11px] text-[13.5px] leading-[1.45] text-ls-muted">
            We couldn&apos;t suggest industries for this offer — search for them below.
          </p>
        )}

        <div className="mt-3">
          <SearchPicker
            ariaLabel="Search business categories"
            placeholder="Search categories, e.g. Veterinarians"
            actionLabel="+ add"
            emptyText="No matching category"
            options={INDUSTRY_CATEGORIES.filter((c) => !draft.industries.includes(c)).map((c) => ({ value: c, label: c }))}
            onPick={(o) => addIndustry(o.value)}
          />
        </div>

        {draft.industries.length > 0 && (
          <div className="mt-4">
            <div className="mb-2 font-ls-mono text-[11px] text-ls-muted">Selected · {draft.industries.length}</div>
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {draft.industries.map((label) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-0.5 rounded-full bg-ls-ink py-[3px] pr-1 pl-[13px] text-[13px] text-ls-paper"
                >
                  {label}
                  <button
                    type="button"
                    aria-label={`Remove ${label}`}
                    onClick={() => update({ industries: draft.industries.filter((x) => x !== label) })}
                    className="inline-flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-ls-panel-label"
                  >
                    <CloseIcon size={12} />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div>
        <FieldLabel optional>Name 1–3 past clients</FieldLabel>
        <Hint className="-mt-1.5 mb-3">We&apos;ll find businesses like them.</Hint>
        <div className="flex flex-col gap-2">
          {draft.pastClients.map((value, i) => (
            <input
              key={i}
              type="text"
              aria-label={`Past client ${i + 1}`}
              placeholder={i === 0 ? 'Business name or Google Maps link' : 'Another one (optional)'}
              value={value}
              onChange={(e) => setPast(i, e.target.value)}
              className={inputClass}
            />
          ))}
        </div>
      </div>

      <div>
        <FieldLabel optional>Any industries to avoid?</FieldLabel>
        <div className="flex flex-wrap gap-2">
          {avoidChips.map((x) => {
            const selected = draft.avoid.includes(x);
            return (
              <Chip key={x} selected={selected} onClick={() => update({ avoid: toggleIn(draft.avoid, x) })}>
                {selected ? '✕' : '+'} {x}
              </Chip>
            );
          })}
        </div>
        <div className="mt-2.5">
          <SearchPicker
            ariaLabel="Search industries to avoid"
            placeholder="Search categories to avoid"
            actionLabel="+ avoid"
            options={INDUSTRY_CATEGORIES.filter((c) => !draft.avoid.includes(c) && !draft.industries.includes(c)).map(
              (c) => ({ value: c, label: c }),
            )}
            onPick={(o) => update({ avoid: [...draft.avoid, o.value] })}
          />
        </div>
      </div>
    </div>
  );
}
