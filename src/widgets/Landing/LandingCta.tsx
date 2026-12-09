import Link from 'next/link';
import { ROUTES } from '@/shared/config/routes';
import { primaryLinkClass } from './styles';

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
          <div className="font-ls-mono text-[11px] leading-[1.9] text-ls-muted">
            <div>FROM / your offer</div>
            <div>TO / your city</div>
            <div className="text-ls-ink">ROUTE / ranked by need</div>
          </div>
        </div>
      </div>
    </section>
  );
}
