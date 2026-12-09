import { SparkIcon } from './icons';

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`font-ls-mono inline-flex items-center gap-[7px] rounded-full border px-3 py-1.5 text-[11px] tracking-[0.08em] ${
        dark ? 'border-[rgba(236,235,225,0.2)] text-[#ADA4AF]' : 'border-ls-pill text-ls-muted'
      }`}
    >
      <SparkIcon />
      {children}
    </span>
  );
}
