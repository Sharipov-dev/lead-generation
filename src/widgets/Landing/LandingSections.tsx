import Link from 'next/link';
import { ROUTES } from '@/shared/config/routes';
import { primaryLinkClass } from './LandingHero';
import { ArrowIcon, GaugeIcon, MailIcon, PencilIcon, PinIcon, SparkIcon, StarIcon } from './icons';
import { AUDIENCES, HEATMAP, LEAD_ROWS, scoreBarColor, TAG_TONES } from './sampleData';

const mono = 'font-ls-mono';
const h2 = 'mt-6 mb-0 text-[clamp(40px,5.4vw,76px)] leading-[1.02] font-normal tracking-[-0.055em]';

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`${mono} inline-flex items-center gap-[7px] rounded-full border px-3 py-1.5 text-[11px] tracking-[0.08em] ${
        dark ? 'border-[rgba(236,235,225,0.2)] text-[#ADA4AF]' : 'border-ls-pill text-ls-muted'
      }`}
    >
      <SparkIcon />
      {children}
    </span>
  );
}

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
            <div className={`${mono} text-[11px] tracking-[0.06em] text-ls-panel-label`}>{label}</div>
            <div className="mt-7 text-[clamp(48px,5.4vw,80px)] leading-none font-light tracking-[-0.055em]">{value}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function WhoItsFor() {
  return (
    <div className="ls-reveal mb-[clamp(80px,9vw,130px)]">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>WHO IT’S FOR</Eyebrow>
          <h2 className={h2}>
            Whatever you sell,
            <br />
            <span className="text-ls-soft">a business nearby needs it</span>
          </h2>
        </div>
        <p className="m-0 max-w-[360px] text-[15px] leading-[1.55] text-ls-muted">
          If your clients are local businesses, leadscout finds them — from web studios to tile crews and cleaning
          companies.
        </p>
      </div>
      <ul className="mt-[clamp(40px,5vw,64px)] mb-0 grid list-none grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3 p-0">
        {AUDIENCES.map((a) => (
          <li key={a.sell} className="flex flex-col gap-3 rounded-xl border border-ls-line bg-ls-surface p-5">
            <span className={`${mono} text-[10.5px] tracking-[0.06em] text-ls-muted`}>YOU SELL</span>
            <h3 className="m-0 text-[21px] font-normal tracking-[-0.035em]">{a.sell}</h3>
            <div className="flex items-center gap-2 text-sm">
              <span className="flex-none text-ls-plum">
                <ArrowIcon />
              </span>
              <span>{a.to}</span>
            </div>
            <div className="mt-auto border-t border-ls-rule pt-3 text-[12.5px] leading-[1.45] text-ls-muted">
              <span className={`${mono} text-[10px] tracking-[0.06em] text-ls-plum`}>SIGNAL</span> · {a.signal}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const STEPS = [
  { n: '01', icon: PencilIcon, title: 'Describe your offer', text: 'Tell us what you sell, to whom, and where.' },
  { n: '02', icon: PinIcon, title: 'We map your city', text: 'Every matching business, with phone, site and email.' },
  {
    n: '03',
    icon: GaugeIcon,
    title: 'AI scores each lead',
    text: 'New location? Remodels in their reviews? No website? If it means they need you, it’s a signal.',
  },
  { n: '04', icon: MailIcon, title: 'Emails, written', text: 'A personal first email for every lead, ready to send.' },
] as const;

function HowItWorks() {
  return (
    <div className="ls-reveal">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>HOW IT WORKS</Eyebrow>
          <h2 className={h2}>
            Four steps,
            <br />
            <span className="text-ls-soft">one afternoon</span>
          </h2>
        </div>
        <span className={`${mono} hidden text-[11.5px] text-ls-muted min-[901px]:inline`}>offer → city → score → inbox</span>
      </div>
      <div className="mt-[clamp(56px,6vw,88px)] grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-x-7 gap-y-10">
        {STEPS.map(({ n, icon: Icon, title, text }, i) => {
          const last = i === STEPS.length - 1;
          return (
            <div key={n}>
              <div className="flex items-center">
                <span
                  className={`relative z-[2] size-3.5 flex-none rounded-full border-[1.5px] border-ls-plum ${
                    last ? 'bg-ls-plum' : 'bg-ls-paper'
                  }`}
                />
                <span
                  className={`h-px flex-1 ${
                    last
                      ? 'bg-[linear-gradient(90deg,#A9AE9F,rgba(169,174,159,0))]'
                      : 'bg-ls-sage min-[901px]:-mr-7'
                  }`}
                />
              </div>
              <div
                className={`mt-7 text-[64px] leading-none font-light tracking-[-0.06em] ${last ? 'text-ls-ink' : 'text-ls-soft'}`}
              >
                {n}
              </div>
              <div className="mt-[22px] flex items-center gap-2.5">
                <span className="inline-flex size-8 flex-none items-center justify-center rounded-md bg-ls-plum text-white">
                  <Icon />
                </span>
                <h3 className="m-0 text-[22px] font-normal tracking-[-0.035em]">{title}</h3>
              </div>
              <p className="mt-2.5 mb-0 max-w-[260px] text-sm leading-[1.5] text-ls-muted">{text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LeadTable() {
  const cols = 'grid grid-cols-[minmax(0,1.5fr)_110px_minmax(0,1.6fr)_88px] gap-3';
  const chip = 'rounded-full border px-[9px] py-1 text-[10.5px] font-medium';
  return (
    <div className="rounded-xl bg-ls-paper p-2.5 text-ls-ink shadow-[0_30px_60px_-36px_rgba(0,0,0,0.6)]">
      <div className={`${mono} flex justify-between px-1 pt-0.5 pb-2 text-[10.5px] text-ls-muted`}>
        <span>A · Ranked lead table</span>
        <span>sample data</span>
      </div>
      <div className="overflow-x-auto rounded-lg border border-[#DDDCD1] bg-[#FBFAF6]">
        <div className="min-w-[540px]" aria-hidden="true">
          <div className="flex items-center justify-between gap-2.5 border-b border-[#E6E5DB] px-3.5 py-[11px]">
            <span className="text-[12.5px] font-medium">Contractors &amp; property managers · Toronto</span>
            <div className="flex gap-1">
              <span className={`${chip} border-ls-ink bg-ls-ink text-ls-paper`}>All signals</span>
              <span className={`${chip} border-[#D6D5CA] bg-white text-[#443D46]`}>Remodels in reviews</span>
              <span className={`${chip} border-[#D6D5CA] bg-white text-[#443D46]`}>Growing</span>
              <span className={`${chip} border-[#D6D5CA] bg-white text-[#443D46]`}>Export</span>
            </div>
          </div>
          <div className={`${cols} ${mono} border-b border-[#E6E5DB] px-3.5 py-2 text-[10px] tracking-[0.05em] text-ls-muted`}>
            <span>BUSINESS</span>
            <span>SCORE ↓</span>
            <span>SIGNALS</span>
            <span />
          </div>
          {LEAD_ROWS.map((r) => (
            <div key={r.name} className={`${cols} items-center border-b border-[#EFEEE6] px-3.5 py-[9px]`}>
              <div className="min-w-0">
                <div className="truncate text-[12.5px]">{r.name}</div>
                <div className="mt-0.5 text-[10.5px] text-ls-muted">{r.area}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-5 text-[13px]">{r.score}</span>
                <span className="h-1 flex-1 overflow-hidden rounded-full bg-[#E6E5DB]">
                  <span
                    className="block h-full rounded-full"
                    style={{ width: `${r.score}%`, background: scoreBarColor(r.score) }}
                  />
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {r.tags.map((t) => (
                  <span key={t.label} className={`rounded-full px-[7px] py-0.5 text-[10.5px] ${TAG_TONES[t.tone]}`}>
                    {t.label}
                  </span>
                ))}
              </div>
              <span className="rounded-[3px] bg-ls-plum px-[9px] py-1.5 text-center text-[10.5px] font-medium whitespace-nowrap text-white">
                Write email
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Heatmap() {
  return (
    <div className="relative z-[2] mt-3.5 w-full min-[901px]:-mt-[72px] min-[901px]:ml-auto min-[901px]:w-[72%]">
      <div className="rounded-xl bg-ls-paper p-2.5 text-ls-ink shadow-[0_36px_70px_-30px_rgba(0,0,0,0.7)]">
        <div className={`${mono} flex justify-between px-1 pt-0.5 pb-2 text-[10.5px] text-ls-muted`}>
          <span>B · Opportunity heatmap</span>
          <span>sample data</span>
        </div>
        <div className="rounded-lg border border-[#DDDCD1] bg-[#FBFAF6] p-3">
          <div className="relative">
            <div
              role="img"
              aria-label="Heatmap of the city: darker squares mean more hot leads"
              className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-[3px]"
            >
              {HEATMAP.map((alpha, i) => (
                <span key={i} className="block aspect-square rounded-[2px]" style={{ background: `rgba(74,44,79,${alpha})` }} />
              ))}
            </div>
            <span className="absolute top-[6%] left-[30%] inline-flex items-center gap-[5px] rounded-full bg-ls-ink px-2 py-1 text-[10.5px] whitespace-nowrap text-ls-paper">
              <span className="size-1.5 rounded-full bg-ls-orchid" />
              Hot cluster · 38 leads
            </span>
          </div>
          <div className="mt-2.5 flex items-center justify-between text-[10.5px] text-ls-muted">
            <span>Cold</span>
            <span className="flex gap-[3px]">
              {[0.1, 0.3, 0.55, 0.8, 1].map((a) => (
                <span key={a} className="h-2 w-[18px] rounded-[2px]" style={{ background: `rgba(74,44,79,${a})` }} />
              ))}
            </span>
            <span>Hot</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function InsideTheApp() {
  return (
    <div className="ls-reveal mt-[clamp(80px,9vw,130px)] overflow-hidden rounded-[clamp(14px,1.6vw,22px)] bg-[#25162B] bg-[linear-gradient(118deg,rgba(255,255,255,0)_18%,rgba(255,255,255,0.06)_30%,rgba(255,255,255,0)_42%),linear-gradient(118deg,rgba(255,255,255,0)_50%,rgba(232,205,236,0.07)_61%,rgba(255,255,255,0)_72%),linear-gradient(118deg,rgba(255,255,255,0)_74%,rgba(255,255,255,0.04)_82%,rgba(255,255,255,0)_90%),radial-gradient(80%_60%_at_18%_0%,#4A2C4F_0%,rgba(74,44,79,0)_65%),radial-gradient(70%_70%_at_92%_100%,#38203E_0%,rgba(56,32,62,0)_70%),linear-gradient(160deg,#2E1C34_0%,#1B1020_100%)] px-[clamp(16px,4vw,56px)] py-[clamp(40px,5vw,72px)] text-ls-paper">
      <div className="grid grid-cols-1 gap-[clamp(32px,4vw,64px)] min-[901px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <span
              className={`${mono} inline-flex items-center gap-[7px] rounded-full border border-[rgba(236,235,225,0.22)] px-3 py-1.5 text-[11px] tracking-[0.08em] text-[#C3B8C6]`}
            >
              <SparkIcon />
              INSIDE THE APP
            </span>
            <h2 className="mt-6 mb-0 text-[clamp(40px,5vw,72px)] leading-[1.02] font-normal tracking-[-0.055em]">
              Every business,
              <br />
              <span className="text-[#9E8EA2]">one</span> score
            </h2>
            <p className="mt-5 mb-0 text-[15px] text-[#C3B8C6]">Your whole market, ranked from hot to cold.</p>
          </div>
          <div className="flex flex-col">
            {[
              ['A', 'Ranked lead table', 'Sort by score, filter by signal, export in one click.'],
              ['B', 'Opportunity heatmap', 'See which neighbourhoods are full of businesses that need you.'],
            ].map(([k, title, text], i) => (
              <div
                key={k}
                className={`flex gap-4 border-t border-[rgba(236,235,225,0.16)] py-[18px] ${i === 1 ? 'border-b' : ''}`}
              >
                <span className={`${mono} pt-1 text-[11px] text-[#A898AB]`}>{k}</span>
                <div>
                  <div className="text-lg tracking-[-0.03em]">{title}</div>
                  <div className="mt-1 text-[13.5px] leading-[1.5] text-[#C3B8C6]">{text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <LeadTable />
          <Heatmap />
        </div>
      </div>
    </div>
  );
}

export function LandingProduct() {
  return (
    <section className="rounded-[clamp(10px,1.2vw,16px)] bg-ls-paper px-[clamp(16px,3.4vw,48px)] pt-[clamp(64px,8vw,120px)] pb-[clamp(16px,3.4vw,48px)]">
      <WhoItsFor />
      <HowItWorks />
      <InsideTheApp />
    </section>
  );
}

export function LandingCta() {
  return (
    <section className="ls-reveal px-[clamp(8px,3vw,44px)] py-[clamp(80px,10vw,150px)]">
      <div className="relative mx-auto grid max-w-[1180px] grid-cols-1 rounded-2xl bg-ls-paper min-[901px]:grid-cols-[minmax(0,1fr)_300px]">
        <div className="p-[clamp(32px,5vw,64px)]">
          <h2 className="m-0 text-[clamp(40px,5.4vw,76px)] leading-[1.02] font-normal tracking-[-0.055em]">
            Your next client
            <br />
            <span className="text-ls-soft">is already on the map.</span>
          </h2>
          <div className="mt-7 flex flex-wrap gap-2">
            <Link href={ROUTES.signup} className={`${primaryLinkClass} px-[18px]`}>
              Find my first leads
            </Link>
          </div>
        </div>
        <div className="relative flex flex-col justify-end gap-7 border-t border-dashed border-[#BFC3B5] p-[clamp(28px,4vw,48px)] min-[901px]:border-t-0 min-[901px]:border-l">
          <span aria-hidden="true" className="absolute -top-[11px] -left-[11px] hidden size-[22px] rounded-full bg-ls-night min-[901px]:block" />
          <span aria-hidden="true" className="absolute -bottom-[11px] -left-[11px] hidden size-[22px] rounded-full bg-ls-night min-[901px]:block" />
          <div className={`${mono} text-[11px] leading-[1.9] text-ls-muted`}>
            <div>FROM / your offer</div>
            <div>TO / your city</div>
            <div className="text-ls-ink">ROUTE / ranked by need</div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FOOTER_COLUMNS = [
  ['PRODUCT', ['Lead finder', 'Scoring', 'AI emails', 'Integrations']],
  ['COMPANY', ['About', 'Contact', 'Careers']],
  ['RESOURCES', ['Docs', 'Cold email & CASL guide', 'Status', 'Changelog']],
] as const;

export function LandingFooter() {
  return (
    <footer className="border-t border-[rgba(236,235,225,0.1)] px-[clamp(16px,3vw,44px)] pt-[clamp(48px,5vw,72px)] text-ls-paper">
      <div className="flex flex-wrap justify-between gap-10">
        <div className="flex-[1_1_260px]">
          <div className="text-[22px] font-medium tracking-[-0.045em]">
            leadscout<span className="text-ls-orchid">.</span>
          </div>
          <p className="mt-2.5 mb-0 max-w-[280px] text-sm leading-[1.5] text-ls-panel-label">
            Find business clients in your city — whatever you sell.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-[72px] gap-y-10">
          {FOOTER_COLUMNS.map(([title, items]) => (
            <div key={title} className="flex min-w-[120px] flex-col gap-2.5 text-sm">
              <span className={`${mono} mb-1 text-[11px] tracking-[0.06em] text-ls-soft`}>{title}</span>
              {items.map((item) => (
                <span key={item} className="text-[#BDB4BF]">
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="mt-[clamp(56px,7vw,100px)] overflow-hidden pb-[0.06em] text-[19.4vw] leading-[0.8] font-normal tracking-[-0.065em] whitespace-nowrap text-[#251A2B]"
      >
        leadscout<span className="text-ls-plum">.</span>
      </div>
      <div className="mt-2 flex flex-wrap justify-between gap-3 border-t border-[rgba(236,235,225,0.1)] pt-[22px] pb-6 text-[12.5px] text-ls-panel-faint">
        <span>© 2026 leadscout. All rights reserved.</span>
      </div>
    </footer>
  );
}
