import type { ReactNode } from 'react';
import { AlertIcon, CheckIcon, InfoIcon } from './OnboardingIcons';
import type { OnboardingDraft } from '../lib/onboardingDraft';

/** Shared building blocks for the onboarding steps (design: leadscout onboarding). */

export interface StepProps {
  draft: OnboardingDraft;
  update: (patch: Partial<OnboardingDraft>) => void;
}

export const primaryButtonClass =
  'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[3px] border-0 bg-ls-plum px-[18px] text-[13px] ' +
  'font-medium text-white disabled:cursor-not-allowed disabled:bg-ls-disabled';

export const outlineButtonClass =
  'inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[3px] border border-ls-sage bg-transparent px-4 ' +
  'text-[13px] font-medium text-ls-ink disabled:cursor-not-allowed disabled:opacity-60';

export function OptionalTag() {
  return (
    <span className="rounded-full border border-ls-pill px-[7px] py-0.5 font-ls-mono text-[10px] font-normal tracking-[0.06em] text-ls-muted">
      OPTIONAL
    </span>
  );
}

const labelClass = 'mb-2.5 flex flex-wrap items-center gap-2 p-0 text-sm font-medium';

export function FieldLabel({ htmlFor, optional, children }: { htmlFor?: string; optional?: boolean; children: ReactNode }) {
  const content = (
    <>
      {children}
      {optional && <OptionalTag />}
    </>
  );
  return htmlFor ? (
    <label htmlFor={htmlFor} className={labelClass}>{content}</label>
  ) : (
    <div className={labelClass}>{content}</div>
  );
}

export function Legend({ optional, children }: { optional?: boolean; children: ReactNode }) {
  return (
    <legend className={labelClass}>
      {children}
      {optional && <OptionalTag />}
    </legend>
  );
}

export function Hint({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`text-[12.5px] leading-[1.45] text-ls-muted ${className}`}>{children}</p>;
}

export function MonoLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`font-ls-mono text-[10.5px] tracking-[0.06em] text-ls-muted ${className}`}>{children}</div>;
}

export function Chip({
  selected, onClick, radio = false, children,
}: { selected: boolean; onClick: () => void; radio?: boolean; children: ReactNode }) {
  const a11y = radio ? { role: 'radio', 'aria-checked': selected } : { 'aria-pressed': selected };
  return (
    <button
      type="button"
      onClick={onClick}
      {...a11y}
      className={`min-h-[38px] cursor-pointer rounded-full border px-3.5 text-[13px] font-medium ${
        selected ? 'border-ls-ink bg-ls-ink text-ls-paper' : 'border-ls-line bg-ls-surface text-ls-ink hover:border-ls-sage'
      }`}
    >
      {children}
    </button>
  );
}

function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-7 w-[46px] flex-none cursor-pointer rounded-full border-0 p-0 ${checked ? 'bg-ls-plum' : 'bg-ls-switch'}`}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] transition-[left] duration-150 ${
          checked ? 'left-[22px]' : 'left-1'
        }`}
      />
    </button>
  );
}

export function SwitchRow({
  title, sub, checked, onChange,
}: { title: string; sub: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-[10px] border border-ls-line bg-ls-surface p-3.5">
      <div>
        <div className="text-sm font-medium">{title}</div>
        <div className="mt-0.5 text-[12.5px] text-ls-muted">{sub}</div>
      </div>
      <Switch checked={checked} onChange={onChange} label={title} />
    </div>
  );
}

const noticeTones = {
  warn: 'border-[rgba(216,180,106,0.6)] bg-[rgba(216,180,106,0.18)] text-[#5C4A22]',
  error: 'border-[#F0C4A8] bg-[#FBE4D6] text-[#8A3610]',
  info: 'border-[rgba(74,44,79,0.2)] bg-ls-lilac text-ls-plum',
};

export function Notice({ tone, children }: { tone: keyof typeof noticeTones; children: ReactNode }) {
  const Icon = tone === 'info' ? InfoIcon : AlertIcon;
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-[13.5px] leading-[1.45] ${noticeTones[tone]}`}
    >
      <Icon size={18} className="mt-px flex-none" />
      <div>{children}</div>
    </div>
  );
}

/** Big toggle card used for popularity levels and outreach channels. */
export function SelectCard({
  selected, onClick, icon, title, sub,
}: { selected: boolean; onClick: () => void; icon: ReactNode; title: string; sub: string }) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex min-h-[150px] cursor-pointer flex-col justify-between gap-[22px] rounded-[10px] border-[1.5px] p-[18px] text-left text-ls-ink ${
        selected ? 'border-ls-plum bg-white' : 'border-ls-line bg-ls-surface hover:border-ls-sage'
      }`}
    >
      <span className="flex w-full items-start justify-between">
        {icon}
        <span
          aria-hidden="true"
          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] text-white ${
            selected ? 'border-ls-plum bg-ls-plum' : 'border-[#BFC3B5] bg-transparent'
          }`}
        >
          <CheckIcon size={10} className={selected ? 'opacity-100' : 'opacity-0'} />
        </span>
      </span>
      <span className="block">
        <span className="block text-[22px] tracking-[-0.035em]">{title}</span>
        <span className="mt-[3px] block text-[13px] text-ls-muted">{sub}</span>
      </span>
    </button>
  );
}
