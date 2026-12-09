import { Eyebrow } from './Eyebrow';
import { ArrowIcon, GaugeIcon, MailIcon, PencilIcon, PinIcon } from './icons';
import { InsideTheApp } from './InsideTheApp';
import { AUDIENCES } from './sampleData';

const h2 = 'mt-6 mb-0 text-[clamp(40px,5.4vw,76px)] leading-[1.02] font-normal tracking-[-0.055em]';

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
            <span className="font-ls-mono text-[10.5px] tracking-[0.06em] text-ls-muted">YOU SELL</span>
            <h3 className="m-0 text-[21px] font-normal tracking-[-0.035em]">{a.sell}</h3>
            <div className="flex items-center gap-2 text-sm">
              <span className="flex-none text-ls-plum">
                <ArrowIcon />
              </span>
              <span>{a.to}</span>
            </div>
            <div className="mt-auto border-t border-ls-rule pt-3 text-[12.5px] leading-[1.45] text-ls-muted">
              <span className="font-ls-mono text-[10px] tracking-[0.06em] text-ls-plum">SIGNAL</span> · {a.signal}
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
        <span className="font-ls-mono hidden text-[11.5px] text-ls-muted min-[901px]:inline">offer → city → score → inbox</span>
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

export function LandingProduct() {
  return (
    <section className="rounded-[clamp(10px,1.2vw,16px)] bg-ls-paper px-[clamp(16px,3.4vw,48px)] pt-[clamp(64px,8vw,120px)] pb-[clamp(16px,3.4vw,48px)]">
      <WhoItsFor />
      <HowItWorks />
      <InsideTheApp />
    </section>
  );
}
