import { CITIES, LANGUAGE_OPTIONS } from '../model/catalog';
import { toggleIn } from '../lib/onboardingDraft';
import { CloseIcon, PinIcon } from './OnboardingIcons';
import { Chip, FieldLabel, Legend, SearchPicker, SwitchRow, inputClass, type StepProps } from './OnboardingControls';

const DEFAULT_RADIUS_KM = 25;

/** Step 3 · Where do you look for clients? */
export function StepArea({ draft, update }: StepProps) {
  const isSelected = (city: string, region: string) => draft.areas.some((a) => a.city === city && a.region === region);

  const setRadius = (index: number, radiusKm: number) =>
    update({ areas: draft.areas.map((a, i) => (i === index ? { ...a, radiusKm } : a)) });

  return (
    <div className="mt-9 flex flex-col gap-6">
      <div className={draft.anywhere ? 'pointer-events-none opacity-45' : undefined} aria-disabled={draft.anywhere}>
        <FieldLabel htmlFor="ob-area">Cities or neighbourhoods</FieldLabel>
        <SearchPicker
          id="ob-area"
          placeholder="Search a city"
          emptyText="No matching place"
          options={CITIES.filter((c) => !isSelected(c.city, c.region)).map((c) => ({
            value: `${c.city}|${c.region}`,
            label: c.city,
            hint: c.region,
          }))}
          onPick={(o) => {
            const region = o.hint ?? '';
            update({ areas: [...draft.areas, { city: o.label, region, radiusKm: DEFAULT_RADIUS_KM }] });
          }}
        />
        {draft.areas.length > 0 && (
          <ul className="m-0 mt-2.5 flex list-none flex-col gap-2 p-0">
            {draft.areas.map((a, i) => (
              <li
                key={`${a.city}|${a.region}`}
                className="flex flex-wrap items-center gap-x-4 gap-y-2.5 rounded-[10px] border border-ls-line bg-ls-surface py-2 pr-1.5 pl-3.5"
              >
                <span className="inline-flex min-w-[150px] items-center gap-2 text-sm font-medium">
                  <PinIcon size={15} className="text-ls-plum" />
                  {a.city} <span className="font-ls-mono text-[10.5px] font-normal text-ls-muted">{a.region}</span>
                </span>
                <label className="flex flex-[1_1_200px] items-center gap-2.5 text-[12.5px] text-ls-muted">
                  Radius
                  <input
                    type="range"
                    min={5}
                    max={100}
                    step={5}
                    value={a.radiusKm}
                    onChange={(e) => setRadius(i, Number(e.target.value))}
                    aria-label={`Radius around ${a.city}`}
                    className="min-w-0 flex-1 accent-ls-plum"
                  />
                  <span className="w-[52px] text-right font-ls-mono text-xs text-ls-ink">{a.radiusKm} km</span>
                </label>
                <button
                  type="button"
                  aria-label={`Remove ${a.city}`}
                  onClick={() => update({ areas: draft.areas.filter((_, j) => j !== i) })}
                  className="inline-flex h-9 w-9 flex-none cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 text-ls-muted"
                >
                  <CloseIcon size={14} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <SwitchRow
        title="Anywhere in Canada"
        sub="Search the whole country instead of specific areas."
        checked={draft.anywhere}
        onChange={(anywhere) => update({ anywhere })}
      />

      <fieldset className="m-0 min-w-0 border-0 p-0">
        <Legend>Languages you work in</Legend>
        <div className="flex flex-wrap gap-2">
          {LANGUAGE_OPTIONS.map((l) => (
            <Chip key={l} selected={draft.languages.includes(l)} onClick={() => update({ languages: toggleIn(draft.languages, l) })}>
              {l}
            </Chip>
          ))}
        </div>
        {draft.languages.includes('Other') && (
          <input
            type="text"
            aria-label="Other language"
            placeholder="Which language?"
            value={draft.languageOther}
            onChange={(e) => update({ languageOther: e.target.value })}
            className={`${inputClass} mt-2.5`}
          />
        )}
      </fieldset>
    </div>
  );
}
