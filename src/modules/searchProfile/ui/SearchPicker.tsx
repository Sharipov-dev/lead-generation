import { useState } from 'react';
import { inputClass } from '@/shared/ui/styles';
import { SearchIcon } from './OnboardingIcons';

interface PickerOption {
  value: string;
  label: string;
  hint?: string;
}

function normalize(value: string): string {
  return value.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

/** Search input with a dropdown of matching options. Enter picks the first match. */
export function SearchPicker({
  id, options, onPick, placeholder, ariaLabel, actionLabel, emptyText,
}: {
  id?: string;
  options: PickerOption[];
  onPick: (option: PickerOption) => void;
  placeholder: string;
  ariaLabel?: string;
  actionLabel?: string;
  emptyText?: string;
}) {
  const [query, setQuery] = useState('');
  const q = normalize(query.trim());
  const matches = q ? options.filter((o) => normalize(o.label).includes(q)).slice(0, 6) : [];

  function pick(option: PickerOption) {
    onPick(option);
    setQuery('');
  }

  return (
    <div className="relative">
      <SearchIcon size={16} className="absolute top-3.5 left-[13px] text-ls-muted" />
      <input
        id={id}
        type="search"
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && matches[0]) {
            e.preventDefault();
            pick(matches[0]);
          }
          if (e.key === 'Escape') setQuery('');
        }}
        className={`${inputClass} pl-[38px]`}
      />
      {q && (matches.length > 0 || emptyText) && (
        <ul
          role="listbox"
          aria-label="Matches"
          className="absolute top-[calc(100%+4px)] right-0 left-0 z-10 m-0 list-none rounded-lg border border-ls-line bg-white p-1.5 shadow-[0_18px_30px_-18px_rgba(28,21,32,0.35)]"
        >
          {matches.map((m, i) => (
            <li key={m.value} role="option" aria-selected={i === 0}>
              <button
                type="button"
                onClick={() => pick(m)}
                className={`flex min-h-10 w-full cursor-pointer items-center justify-between gap-2.5 rounded-md border-0 px-2.5 text-left text-sm text-ls-ink hover:bg-[#F2F1EA] ${
                  i === 0 ? 'bg-[#F2F1EA]' : 'bg-transparent'
                }`}
              >
                {m.label}
                <span className="font-ls-mono text-[10.5px] text-ls-muted">{m.hint ?? actionLabel}</span>
              </button>
            </li>
          ))}
          {matches.length === 0 && <li className="p-2.5 text-[13px] text-ls-muted">{emptyText}</li>}
        </ul>
      )}
    </div>
  );
}
