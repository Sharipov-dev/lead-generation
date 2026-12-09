import Link from 'next/link';
import { ROUTES } from '@/shared/config/routes';
import { primaryLinkClass } from './styles';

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
          <div className="font-ls-mono hidden items-center gap-2.5 text-[11.5px] text-ls-muted min-[901px]:flex">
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
