import { SparkIcon } from './icons';
import { HEATMAP, LEAD_ROWS, scoreBarColor, TAG_TONES } from './sampleData';

function LeadTable() {
  const cols = 'grid grid-cols-[minmax(0,1.5fr)_110px_minmax(0,1.6fr)_88px] gap-3';
  const chip = 'rounded-full border px-[9px] py-1 text-[10.5px] font-medium';
  return (
    <div className="rounded-xl bg-ls-paper p-2.5 text-ls-ink shadow-[0_30px_60px_-36px_rgba(0,0,0,0.6)]">
      <div className="font-ls-mono flex justify-between px-1 pt-0.5 pb-2 text-[10.5px] text-ls-muted">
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
          <div className={`${cols} font-ls-mono border-b border-[#E6E5DB] px-3.5 py-2 text-[10px] tracking-[0.05em] text-ls-muted`}>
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
        <div className="font-ls-mono flex justify-between px-1 pt-0.5 pb-2 text-[10.5px] text-ls-muted">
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

export function InsideTheApp() {
  return (
    <div className="ls-reveal mt-[clamp(80px,9vw,130px)] overflow-hidden rounded-[clamp(14px,1.6vw,22px)] bg-[#25162B] bg-[linear-gradient(118deg,rgba(255,255,255,0)_18%,rgba(255,255,255,0.06)_30%,rgba(255,255,255,0)_42%),linear-gradient(118deg,rgba(255,255,255,0)_50%,rgba(232,205,236,0.07)_61%,rgba(255,255,255,0)_72%),linear-gradient(118deg,rgba(255,255,255,0)_74%,rgba(255,255,255,0.04)_82%,rgba(255,255,255,0)_90%),radial-gradient(80%_60%_at_18%_0%,#4A2C4F_0%,rgba(74,44,79,0)_65%),radial-gradient(70%_70%_at_92%_100%,#38203E_0%,rgba(56,32,62,0)_70%),linear-gradient(160deg,#2E1C34_0%,#1B1020_100%)] px-[clamp(16px,4vw,56px)] py-[clamp(40px,5vw,72px)] text-ls-paper">
      <div className="grid grid-cols-1 gap-[clamp(32px,4vw,64px)] min-[901px]:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <span
              className="font-ls-mono inline-flex items-center gap-[7px] rounded-full border border-[rgba(236,235,225,0.22)] px-3 py-1.5 text-[11px] tracking-[0.08em] text-[#C3B8C6]"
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
                <span className="font-ls-mono pt-1 text-[11px] text-[#A898AB]">{k}</span>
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
