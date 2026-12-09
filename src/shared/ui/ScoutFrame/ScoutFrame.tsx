import Link from 'next/link';

interface ScoutFrameProps {
  /** Right side of the top bar (status text, links). */
  topRight?: React.ReactNode;
  /** Desktop side column next to the card (hidden on phones by the caller). */
  aside?: React.ReactNode;
  /** Body width: 680px for flows, 1100px for tables. */
  wide?: boolean;
  /** Makes the logo a link (e.g. back to the dashboard). */
  logoHref?: string;
  /** Rendered under the body, inside the card (the onboarding's sticky Back / Continue bar). */
  footer?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * The leadscout paper card on the night background, as in the onboarding design:
 * a top bar with the logo, a centred body, and an optional dark column beside it.
 * Expects the page background (`bg-ls-night font-ls`) from its layout.
 */
export function ScoutFrame({ topRight, aside, wide = false, logoHref, footer, children }: ScoutFrameProps) {
  const logo = (
    <span className="text-[19px] font-medium tracking-[-0.045em]">
      leadscout<span className="text-ls-orchid">.</span>
    </span>
  );

  return (
    <div className="flex min-h-screen items-start gap-3 p-1.5 lg:p-3">
      <div className="relative flex min-h-[calc(100vh-12px)] min-w-0 flex-1 flex-col rounded-[10px] bg-ls-paper lg:min-h-[calc(100vh-24px)] lg:rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3.5 border-b border-ls-rule px-4 py-3.5 lg:px-7 lg:py-[18px]">
          {logoHref ? (
            <Link href={logoHref} className="text-ls-ink no-underline">
              {logo}
            </Link>
          ) : (
            logo
          )}
          {topRight}
        </div>
        <main className="flex flex-1 justify-center px-[18px] pt-[26px] pb-8 lg:px-14 lg:pt-12 lg:pb-14">
          <div className={`w-full ${wide ? 'max-w-[1100px]' : 'max-w-[680px]'}`}>{children}</div>
        </main>
        {footer}
      </div>
      {aside}
    </div>
  );
}
