import { Eyebrow } from './Eyebrow';
import { MailIcon, PinIcon, StarIcon } from './icons';

const STATS = [
  ['A / RESULTS PER SEARCH', 'No 120 cap'],
  ['B / BUYING SIGNALS PER LEAD', '10+'],
  ['C / EXPORT TO INSTANTLY & SMARTLEAD', '1 click'],
] as const;

export function LandingWhy() {
  const bubble = 'inline-flex size-[1.1em] max-h-11 max-w-11 items-center justify-center rounded-full';
  return (
    <section className="ls-reveal px-[clamp(20px,4vw,56px)] py-[clamp(80px,10vw,150px)] text-ls-paper">
      <Eyebrow dark>WHY LEADSCOUT</Eyebrow>
      <p className="mt-9 mb-0 max-w-[1180px] text-[clamp(28px,3.6vw,54px)] leading-[1.14] font-normal tracking-[-0.045em]">
        leadscout{' '}
        <span
          aria-hidden="true"
          className="mx-1 inline-flex items-center gap-1 rounded-full border border-[#34253A] bg-[#261A2B] p-[5px] align-middle"
        >
          <span className={`${bubble} bg-ls-plum text-ls-paper`}>
            <PinIcon size="45%" />
          </span>
          <span className={`${bubble} bg-ls-paper text-ls-ink`}>
            <StarIcon size="45%" />
          </span>
          <span className={`${bubble} bg-[#34253A] text-ls-paper`}>
            <MailIcon size="45%" />
          </span>
        </span>{' '}
        turns a city into a ranked list:{' '}
        <span className="text-ls-soft">every local business, scored by how badly it needs what you sell,</span> with the
        first email already written.
      </p>
      <div className="mt-[clamp(64px,7vw,104px)] grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-8">
        {STATS.map(([label, value]) => (
          <div key={label} className="border-t border-[rgba(236,235,225,0.18)] pt-[18px]">
            <div className="font-ls-mono text-[11px] tracking-[0.06em] text-ls-panel-label">{label}</div>
            <div className="mt-7 text-[clamp(48px,5.4vw,80px)] leading-none font-light tracking-[-0.055em]">{value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
