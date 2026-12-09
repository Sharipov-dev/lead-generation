import { inputClass } from '@/shared/ui/styles';
import { PRICE_OPTIONS, SERVICE_OPTIONS } from '../model/catalog';
import { toggleIn } from '../lib/onboardingDraft';
import { Chip, FieldLabel, Hint, Legend, MonoLabel, type StepProps } from './OnboardingControls';

/** Step 1 · What do you sell? */
export function StepServices({ draft, update }: StepProps) {
  const chips = (group: 'trade' | 'digital') =>
    SERVICE_OPTIONS.filter((s) => s.group === group).map((s) => (
      <Chip
        key={s.id}
        selected={draft.services.includes(s.id)}
        onClick={() => update({ services: toggleIn(draft.services, s.id) })}
      >
        {s.label}
      </Chip>
    ));

  return (
    <div className="mt-9 flex flex-col gap-[30px]">
      <div>
        <FieldLabel htmlFor="ob-site" optional>What&apos;s your website?</FieldLabel>
        <input
          id="ob-site"
          type="url"
          inputMode="url"
          autoComplete="url"
          placeholder="yourstudio.com"
          value={draft.website}
          onChange={(e) => update({ website: e.target.value })}
          className={inputClass}
        />
        <Hint className="mt-2">Helps us understand your business and the clients you serve.</Hint>
      </div>

      <fieldset className="m-0 min-w-0 border-0 p-0">
        <Legend>What do you sell?</Legend>
        <Hint className="-mt-1 mb-3">Pick everything that applies.</Hint>
        <MonoLabel className="mb-2">TRADES &amp; SERVICES</MonoLabel>
        <div className="flex flex-wrap gap-2">{chips('trade')}</div>
        <MonoLabel className="mt-4 mb-2">DIGITAL &amp; MARKETING</MonoLabel>
        <div className="flex flex-wrap gap-2">{chips('digital')}</div>
        {draft.services.includes('other') && (
          <input
            type="text"
            aria-label="What else do you sell?"
            placeholder="What else do you sell?"
            value={draft.otherService}
            onChange={(e) => update({ otherService: e.target.value })}
            className={`${inputClass} mt-2.5`}
          />
        )}
      </fieldset>

      <div>
        <FieldLabel htmlFor="ob-offer">Describe your offer in 1–2 sentences</FieldLabel>
        <textarea
          id="ob-offer"
          rows={3}
          placeholder="e.g. We lay tile for renovation contractors · I build websites for dental clinics"
          value={draft.offer}
          onChange={(e) => update({ offer: e.target.value })}
          className={`${inputClass} resize-y py-3 leading-normal`}
        />
      </div>

      <fieldset className="m-0 min-w-0 border-0 p-0">
        <Legend>Typical project price</Legend>
        <div role="radiogroup" aria-label="Typical project price" className="flex flex-wrap gap-2">
          {PRICE_OPTIONS.map((p) => (
            <Chip key={p.id} radio selected={draft.price === p.id} onClick={() => update({ price: p.id })}>
              {p.label}
            </Chip>
          ))}
        </div>
      </fieldset>
    </div>
  );
}
