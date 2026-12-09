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
              <span className="font-ls-mono mb-1 text-[11px] tracking-[0.06em] text-ls-soft">{title}</span>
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
