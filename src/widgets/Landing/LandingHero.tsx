import Link from 'next/link';
import { ROUTES } from '@/shared/config/routes';
import { CheckIcon, SparkIcon } from './icons';
import { SCAN_FEED } from './sampleData';

const mono = 'font-ls-mono';
const highlight = 'rounded-[3px] bg-[rgba(154,107,163,0.26)] px-1 py-px text-[#F1E6F2]';
const pill = 'rounded-full border border-ls-line bg-ls-surface px-[9px] py-1 text-[11.5px]';

export const primaryLinkClass =
  'inline-flex min-h-10 items-center rounded-[3px] bg-ls-plum px-4 text-[13px] font-medium text-white hover:bg-[#3B2240]';

export function LandingNav() {
  return (
    <header className="sticky top-[clamp(6px,0.85vw,12px)] z-50 h-0">
      <div className="p-[clamp(8px,1vw,14px)]">
        <nav
          aria-label="Main"
          className="flex items-center justify-between gap-3 rounded-[10px] border border-ls-line bg-[rgba(247,246,240,0.88)] py-1.5 pr-1.5 pl-3.5 backdrop-blur-[10px]"
        >
          <Link href={ROUTES.landing} className="text-[19px] font-medium tracking-[-0.045em]">
            leadscout<span className="text-ls-orchid">.</span>
          </Link>
          <div className={`${mono} hidden items-center gap-2.5 text-[11.5px] text-ls-muted min-[901px]:flex`}>
            <span>/ toronto</span>
            <span>/ any trade</span>
            <span className="inline-flex items-center gap-1.5 text-ls-ink">
              <span className="ls-live-dot inline-block size-1.5 rounded-full bg-ls-orchid" />
              live
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Link href={ROUTES.login} className={primaryLinkClass}>
              Log in
            </Link>
            <Link
              href={ROUTES.signup}
              className="inline-flex min-h-10 items-center rounded-[3px] border border-ls-line bg-white px-4 text-[13px] font-medium"
            >
              Sign up
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

function EmailDraft() {
  return (
    <div className="max-w-[520px] rounded-xl border border-[#2A2130] bg-ls-ink p-[18px] text-ls-paper shadow-[0_34px_60px_-34px_rgba(28,21,32,0.6)]">
      <div className="flex items-center justify-between gap-2.5">
        <span className={`${mono} inline-flex items-center gap-[7px] text-[11px] tracking-[0.04em] text-ls-panel-label`}>
          <SparkIcon />
          AI email draft
        </span>
        <div className="inline-flex gap-0.5 rounded-full bg-[#251C29] p-[3px] text-[11px] font-medium" aria-hidden="true">
          <span className="rounded-full bg-ls-paper px-2.5 py-1 text-ls-ink">Friendly</span>
          <span className="px-2.5 py-1 text-ls-panel-label">Direct</span>
        </div>
      </div>
      <div className="mt-3.5 text-[14.5px] tracking-[-0.015em]">
        <span className="text-ls-panel-faint">Subject:</span> Tile crew for your bathroom remodels?
      </div>
      <div className="my-3 h-px bg-[#2A2130]" />
      <p className="m-0 text-[13px] leading-[1.65] text-[#C6BCC8]">
        Hi Marco — Northline’s reviews are full of <span className={highlight}>bathroom remodels</span>, your team page{' '}
        <span className={highlight}>lists no tile specialist</span>, and you’ve added{' '}
        <span className={highlight}>38 reviews this year</span>. My crew of 4 handles tile &amp; stone for contractors
        across Toronto — insured and free from May. Need a reliable sub?
      </p>
    </div>
  );
}

function ScanPanel() {
  return (
    <div className="relative h-[clamp(600px,48vw,680px)] overflow-hidden rounded-[14px] bg-ls-ink">
      <div className={`${mono} absolute inset-x-[18px] top-[22px] flex justify-between gap-3.5 text-[10.5px] text-ls-panel-faint`}>
        <span>/ scan feed · sample</span>
        <span className="flex gap-3.5">
          <span>
            scanned <span className="text-ls-paper">1,284</span>
          </span>
          <span className="hidden min-[901px]:inline">
            hot <span className="text-[#C8A5CE]">38</span>
          </span>
        </span>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-3.5 top-16 bottom-[236px] overflow-hidden [mask-image:linear-gradient(180deg,transparent_0%,#000_14%,#000_80%,transparent_100%)]"
      >
        <div className="ls-feed flex flex-col">
          {SCAN_FEED.map((f, i) => {
            const hot = f.score >= 80;
            return (
              <div
                key={i}
                className="grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-3 border-b border-ls-panel-line px-1 py-[11px]"
              >
                <span className={`${mono} text-[10.5px] text-ls-soft`}>{f.time}</span>
                <div className="min-w-0">
                  <div className="truncate text-[13.5px] tracking-[-0.01em] text-ls-paper">{f.name}</div>
                  <div className="mt-0.5 truncate text-[11px] text-ls-panel-faint">
                    {f.area} · {f.signal}
                  </div>
                </div>
                <span
                  className={`min-w-10 rounded-full border px-2 py-1 text-center text-xs ${
                    hot
                      ? 'border-[rgba(154,107,163,0.45)] bg-[rgba(154,107,163,0.22)] text-[#DCC3E0]'
                      : 'border-[#33293A] text-ls-panel-label'
                  }`}
                >
                  {f.score}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute inset-x-3.5 bottom-3.5 rounded-[10px] bg-ls-paper p-4 text-ls-ink shadow-[0_24px_40px_-24px_rgba(0,0,0,0.6)]">
        <div className="flex items-center justify-between gap-2.5">
          <span className={`${mono} text-[11px] tracking-[0.04em] text-ls-muted`}>Lead score</span>
          <div className="inline-flex gap-0.5 rounded-full bg-ls-seg p-[3px] text-[11px] font-medium text-[#443D46]" aria-hidden="true">
            <span className="px-2.5 py-1">Web design</span>
            <span className="rounded-full bg-ls-ink px-2.5 py-1 text-ls-paper">Tile &amp; stone</span>
            <span className="hidden px-2.5 py-1 sm:inline">Cleaning</span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-4">
          <div className="relative size-[76px] flex-none">
            <svg width="76" height="76" viewBox="0 0 84 84" role="img" aria-label="Score 92 out of 100">
              <circle cx="42" cy="42" r="34" fill="none" stroke="#D9D8CC" strokeWidth="7" />
              <circle
                cx="42"
                cy="42"
                r="34"
                fill="none"
                stroke="#4A2C4F"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="196.5 213.6"
                transform="rotate(-90 42 42)"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[22px] leading-none tracking-[-0.04em]">92</span>
              <span className="mt-0.5 text-[10px] text-ls-muted">/100</span>
            </div>
          </div>
          <div className="min-w-0">
            <div className="text-lg tracking-[-0.03em]">Northline Renovations</div>
            <div className="mt-[3px] text-xs text-ls-muted">Toronto · General contractor · sample</div>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className={pill}>Bathroom remodels in reviews</span>
          <span className={pill}>No tile specialist listed</span>
          <span className={pill}>+38 reviews this year</span>
          <span className={pill}>Owner: Marco R.</span>
        </div>
      </div>
    </div>
  );
}

export function LandingHero() {
  return (
    <section className="relative rounded-[clamp(10px,1.2vw,16px)] bg-ls-paper px-[clamp(16px,3.4vw,48px)] pt-[clamp(96px,9vw,120px)] pb-[clamp(28px,3vw,40px)]">
      <div className="grid grid-cols-1 gap-[clamp(24px,3vw,48px)] min-[901px]:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
        <div className="flex flex-col justify-between gap-10 pt-[clamp(8px,2vw,32px)]">
          <div>
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-ls-line bg-ls-surface py-1.5 pr-3.5 pl-1.5 text-[13px] text-[#443D46]">
              <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#D8B46A] text-ls-ink">
                <CheckIcon />
              </span>
              <span>Built for anyone who sells to local businesses</span>
            </div>
            <h1 className="mt-[30px] mb-0 text-[clamp(40px,5.4vw,76px)] leading-none font-normal tracking-[-0.055em]">
              Find the clients
              <br />
              <span className="text-ls-soft">who need you</span>
              <br />
              right now
            </h1>
            <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-6">
              <p className="m-0 max-w-[380px] text-[15px] leading-[1.55] text-ls-muted">
                Describe what you sell. We scan your city, score every local business by how much it needs you, and
                write the first email.
              </p>
            </div>
          </div>
          <EmailDraft />
        </div>

        <ScanPanel />
      </div>

      <div className="mt-[clamp(48px,5vw,72px)]" aria-hidden="true">
        <div className={`${mono} flex justify-between text-[10.5px] text-ls-muted`}>
          <span>0</span>
          <span>1 km</span>
          <span>2 km</span>
          <span>3 km</span>
          <span>4 km</span>
        </div>
        <div className="mt-1.5 h-[9px] border-b border-ls-sage bg-[repeating-linear-gradient(90deg,#A9AE9F_0,#A9AE9F_1px,transparent_1px,transparent_24px)]" />
      </div>
      <div className="mt-7 flex flex-wrap justify-between gap-x-10 gap-y-4">
        <span className={`${mono} inline-flex w-[140px] items-center gap-1.5 pt-2 text-xs text-ls-muted`}>
          <SparkIcon size={11} />
          /why/
        </span>
        <p className="m-0 max-w-[860px] flex-[1_1_420px] text-[clamp(22px,2.3vw,32px)] leading-[1.2] tracking-[-0.035em]">
          <span className="text-ls-soft">Most lead lists are just phone books.</span> leadscout ranks every business by
          buying signals, so you only write to the ones likely to say yes.
        </p>
      </div>
    </section>
  );
}
