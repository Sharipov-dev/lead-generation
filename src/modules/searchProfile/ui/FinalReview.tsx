import { profileSummary } from '../lib/describeProfile';
import { ArrowRightIcon, SparkIcon } from './OnboardingIcons';
import { outlineButtonClass, primaryButtonClass } from './OnboardingControls';
import type { OnboardingDraft } from '../lib/onboardingDraft';
import type { OnboardingStep } from '../model/types';

interface FinalReviewProps {
  draft: OnboardingDraft;
  skipCount: number;
  pending: boolean;
  onEdit: (step: OnboardingStep) => void;
  onComplete: () => void;
}

/** Review screen: the profile as one sentence, each highlighted part links back to its step. */
export function FinalReview({ draft, skipCount, pending, onEdit, onComplete }: FinalReviewProps) {
  return (
    <div>
      <span className="inline-flex items-center gap-[7px] rounded-full border border-ls-pill px-3 py-1.5 font-ls-mono text-[11px] tracking-[0.08em] text-ls-muted">
        <SparkIcon size={10} />
        READY TO SEARCH
      </span>
      <h1 className="mt-[22px] text-[clamp(34px,3.6vw,52px)] leading-[1.02] font-normal tracking-[-0.05em]">
        Your search <span className="text-ls-soft">profile</span>
      </h1>
      <p className="mt-3.5 text-[15px] text-ls-muted">Here&apos;s what we&apos;ll look for. Tap any highlighted part to change it.</p>

      <p className="mt-[30px] text-[clamp(22px,2.2vw,30px)] leading-[1.45] tracking-[-0.03em]">
        {profileSummary(draft, skipCount).map((part, i) =>
          part.step ? (
            <button
              key={i}
              type="button"
              onClick={() => part.step && onEdit(part.step)}
              aria-label={`Change ${part.what}`}
              className="inline cursor-pointer rounded-t-[2px] border-0 border-b-[1.5px] border-solid border-ls-plum bg-[rgba(74,44,79,0.09)] px-[3px] font-medium tracking-[inherit] text-ls-ink"
            >
              {part.text}
            </button>
          ) : (
            <span key={i}>{part.text}</span>
          ),
        )}
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        <button type="button" onClick={onComplete} disabled={pending} className={`${primaryButtonClass} min-h-12 px-[22px] text-sm`}>
          {pending ? 'Starting…' : 'Find my first leads'}
          <ArrowRightIcon size={16} />
        </button>
        <button type="button" onClick={() => onEdit(1)} disabled={pending} className={`${outlineButtonClass} min-h-12 px-5 text-sm`}>
          Edit answers
        </button>
      </div>
    </div>
  );
}
