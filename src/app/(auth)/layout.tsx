import Link from 'next/link';
import { ROUTES } from '@/shared/config/routes';

const STEPS = [
  ['01', 'Tell us what you sell', 'Seven quick questions: services, ideal clients, area.'],
  ['02', 'We scan your market', 'Local businesses that match your profile and show buying signals.'],
  ['03', 'Reach out', 'Leads with the contact channels you prefer, minus your skip list.'],
] as const;

/** leadscout-styled frame shared by /login and /signup: paper card with the form, dark panel beside it. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen gap-3 bg-ls-night p-1.5 font-ls text-ls-ink lg:p-3">
      <div className="flex min-h-[calc(100vh-12px)] flex-1 flex-col rounded-[10px] bg-ls-paper lg:min-h-[calc(100vh-24px)] lg:rounded-2xl">
        <header className="border-b border-ls-rule px-4 py-3.5 lg:px-7 lg:py-[18px]">
          <Link href={ROUTES.landing} className="text-[19px] font-medium tracking-[-0.045em]">
            leadscout<span className="text-ls-orchid">.</span>
          </Link>
        </header>
        <main className="flex flex-1 items-center justify-center px-[18px] py-10 lg:px-14">{children}</main>
      </div>

      <aside className="sticky top-3 hidden h-[calc(100vh-24px)] w-[420px] shrink-0 flex-col justify-between rounded-2xl px-8 py-9 text-white lg:flex">
        <span className="font-ls-mono text-[11px] tracking-[0.08em] text-ls-panel-label">HOW IT WORKS</span>
        <ol className="m-0 flex list-none flex-col gap-0 p-0">
          {STEPS.map(([n, title, desc]) => (
            <li key={n} className="flex gap-4 border-t border-ls-panel-line py-5">
              <span className="font-ls-mono text-[11px] text-ls-orchid">{n}</span>
              <div>
                <p className="m-0 text-[17px] tracking-[-0.02em]">{title}</p>
                <p className="mt-1.5 mb-0 text-[13.5px] leading-[1.5] text-ls-panel-faint">{desc}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="m-0 text-[clamp(26px,2.2vw,32px)] leading-[1.1] font-light tracking-[-0.04em]">
          Find local businesses that <span className="text-ls-orchid">need what you sell.</span>
        </p>
      </aside>
    </div>
  );
}
