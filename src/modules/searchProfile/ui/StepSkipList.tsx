import { useRef, useState } from 'react';
import { inputClass } from '@/shared/ui/styles';
import { countSkipListRows } from '../lib/countSkipListRows';
import { FileIcon, UploadIcon } from './OnboardingIcons';
import { FieldLabel, Hint, outlineButtonClass } from './OnboardingControls';

export interface SkipListDraft {
  /** Businesses already stored on the server. */
  saved: number;
  file: { name: string; text: string } | null;
  pasted: string;
}

interface StepSkipListProps {
  skip: SkipListDraft;
  onChange: (patch: Partial<SkipListDraft>) => void;
  onSkip: () => void;
  disabled: boolean;
}

/** Step 7 · Anyone we should skip? Nothing is uploaded until the step is submitted. */
export function StepSkipList({ skip, onChange, onSkip, disabled }: StepSkipListProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const fileCount = skip.file ? countSkipListRows(skip.file.text) : 0;

  async function readFile(file: File | undefined) {
    if (!file) return;
    onChange({ file: { name: file.name, text: await file.text() } });
  }

  return (
    <div className="mt-8 flex flex-col gap-[22px]">
      {skip.saved > 0 && (
        <Hint>
          {skip.saved} {skip.saved === 1 ? 'business is' : 'businesses are'} already on your skip list.
        </Hint>
      )}

      {skip.file ? (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-ls-line bg-white py-3.5 pr-2.5 pl-4">
          <span aria-hidden="true" className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-ls-lilac text-ls-plum">
            <FileIcon size={18} />
          </span>
          <div className="min-w-0 flex-[1_1_200px]">
            <div className="truncate text-sm font-medium">{skip.file.name}</div>
            <div className="mt-0.5 text-[13px] text-ls-plum">
              {fileCount} {fileCount === 1 ? 'business' : 'businesses'} will be excluded
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChange({ file: null })}
            className="min-h-9 cursor-pointer border-0 bg-transparent px-3 text-[12.5px] font-medium text-ls-muted"
          >
            Remove
          </button>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            void readFile(e.dataTransfer.files[0]);
          }}
          className={`flex flex-col items-center gap-2.5 rounded-xl border-[1.5px] border-dashed px-5 py-[34px] text-center ${
            dragging ? 'border-ls-plum bg-white' : 'border-ls-sage bg-ls-surface'
          }`}
        >
          <span aria-hidden="true" className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-ls-plum text-white">
            <UploadIcon size={20} />
          </span>
          <div className="text-[17px] tracking-[-0.02em]">Drop a CSV here</div>
          <div className="max-w-[320px] text-[13px] leading-[1.45] text-ls-muted">
            One business per row — a name, website or Google Maps link.
          </div>
          <button type="button" onClick={() => inputRef.current?.click()} className={`${outlineButtonClass} mt-1 px-[18px]`}>
            Choose file
          </button>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,text/csv,text/plain"
            className="hidden"
            onChange={(e) => {
              void readFile(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
        </div>
      )}

      <div>
        <FieldLabel htmlFor="ob-skiplist">Or paste names or domains</FieldLabel>
        <textarea
          id="ob-skiplist"
          rows={4}
          placeholder="One per line, e.g. harbourline-dental.example"
          value={skip.pasted}
          onChange={(e) => onChange({ pasted: e.target.value })}
          className={`${inputClass} resize-y py-3 font-ls-mono text-sm leading-[1.55]`}
        />
      </div>

      <button type="button" onClick={onSkip} disabled={disabled} className={`${outlineButtonClass} min-h-[52px] w-full justify-center text-sm`}>
        Skip, I&apos;ll do it later
      </button>
    </div>
  );
}
