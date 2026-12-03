'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/shared/config/routes';
import { addSkipListAction, completeOnboardingAction, saveStepAction } from '../api/searchProfile.actions';
import { profileRows } from '../lib/describeProfile';
import {
  draftFromProfile, initialScreen, missingForStep, nextScreen, previousScreen, stepInput,
  type OnboardingDraft, type OnboardingScreen,
} from '../lib/onboardingDraft';
import { STEP_COPY } from '../model/catalog';
import { ONBOARDING_STEPS, type OnboardingStep, type SearchProfile } from '../model/types';
import { FinalReview } from './FinalReview';
import { ArrowLeftIcon, ArrowRightIcon, Dot } from './OnboardingIcons';
import { Notice, OptionalTag, outlineButtonClass, primaryButtonClass } from './OnboardingControls';
import { ProfileAside, ProfileSheet } from './ProfilePanel';
import { StepArea } from './StepArea';
import { StepClients } from './StepClients';
import { StepOutreach } from './StepOutreach';
import { StepServices } from './StepServices';
import { StepSignals } from './StepSignals';
import { StepPopularity } from './StepPopularity';
import { StepSkipList, type SkipListDraft } from './StepSkipList';

/** Result of starting the first search; the search module's server action is passed in by the page. */
export type StartSearchResult = { ok: true; runId: string } | { ok: false; message: string };

interface OnboardingWizardProps {
  profile: SearchProfile | null;
  skipListCount: number;
  /** Starts a search run once onboarding is complete ("Find my first leads"). */
  startSearch: () => Promise<StartSearchResult>;
}

/**
 * The 7-step onboarding plus the review screen. Each "Continue" saves that step via `saveStepAction`,
 * so a user who leaves comes back to `currentStep` with their answers filled in.
 */
export function OnboardingWizard({ profile, skipListCount, startSearch }: OnboardingWizardProps) {
  const router = useRouter();
  const [screen, setScreen] = useState<OnboardingScreen>(() => initialScreen(profile));
  const [draft, setDraft] = useState<OnboardingDraft>(() => draftFromProfile(profile));
  const [skip, setSkip] = useState<SkipListDraft>({ saved: skipListCount, file: null, pasted: '' });
  const [error, setError] = useState<string | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const step = screen === 'final' ? null : screen;
  const missing = step ? missingForStep(step, draft) : null;
  const back = previousScreen(screen);
  const rows = profileRows(draft, skip.saved, screen === 'final' || screen >= 5);

  const update = (patch: Partial<OnboardingDraft>) => setDraft((d) => ({ ...d, ...patch }));

  function go(next: OnboardingScreen) {
    setScreen(next);
    setError(null);
    setSheetOpen(false);
    window.scrollTo({ top: 0 });
  }

  /** Runs a save; the task returns an error message or null on success. */
  function run(task: () => Promise<string | null>) {
    setError(null);
    startTransition(async () => {
      try {
        const message = await task();
        if (message) setError(message);
      } catch {
        setError('Something went wrong. Please try again.');
      }
    });
  }

  /** Uploads the CSV and/or pasted list. Returns an error message, or null when everything was saved. */
  async function saveSkipList(): Promise<string | null> {
    const uploads = [
      ...(skip.file ? [{ text: skip.file.text, source: 'csv' as const }] : []),
      ...(skip.pasted.trim() ? [{ text: skip.pasted, source: 'manual' as const }] : []),
    ];
    for (const upload of uploads) {
      const result = await addSkipListAction(upload.text, upload.source);
      if (!result.ok) return result.message ?? 'Could not save the skip list. Please try again.';
      setSkip((s) => ({
        saved: s.saved + result.added,
        file: upload.source === 'csv' ? null : s.file,
        pasted: upload.source === 'manual' ? '' : s.pasted,
      }));
    }
    return null;
  }

  function saveStep(current: OnboardingStep, withSkipList = true) {
    run(async () => {
      if (current === 7 && withSkipList) {
        const skipError = await saveSkipList();
        if (skipError) return skipError;
      }

      const result = await saveStepAction(stepInput(current, draft));
      if (!result.ok) return result.message ?? 'Could not save. Please try again.';

      go(nextScreen(current));
      return null;
    });
  }

  function skipSkipList() {
    setSkip((s) => ({ ...s, file: null, pasted: '' }));
    saveStep(7, false);
  }

  function complete() {
    run(async () => {
      const result = await completeOnboardingAction();
      if (!result.ok) return result.message ?? 'Could not save. Please try again.';

      const search = await startSearch();
      if (!search.ok) return search.message;

      router.push(ROUTES.searchRun(search.runId));
      return null;
    });
  }

  return (
    <div className="flex min-h-screen items-start gap-3 p-1.5 lg:p-3">
      <div className="relative flex min-h-[calc(100vh-12px)] min-w-0 flex-1 flex-col rounded-[10px] bg-ls-paper lg:min-h-[calc(100vh-24px)] lg:rounded-2xl">
        {/* top bar */}
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3.5 border-b border-ls-rule px-4 py-3.5 lg:px-7 lg:py-[18px]">
          <span className="text-[19px] font-medium tracking-[-0.045em]">
            leadscout<span className="text-ls-orchid">.</span>
          </span>
          {step && (
            <div
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={ONBOARDING_STEPS.length}
              aria-valuenow={step}
              aria-label="Onboarding progress"
              className="order-3 flex flex-[1_1_100%] items-center gap-3 lg:order-1 lg:flex-[0_1_420px]"
            >
              <span className="font-ls-mono text-[11.5px] whitespace-nowrap text-ls-muted">
                Step {step} of {ONBOARDING_STEPS.length}
              </span>
              <div aria-hidden="true" className="grid flex-1 grid-cols-7 gap-1">
                {ONBOARDING_STEPS.map((n) => (
                  <span key={n} className={`h-[3px] rounded-full ${n <= step ? 'bg-ls-plum' : 'bg-ls-track'}`} />
                ))}
              </div>
            </div>
          )}
          <span className="order-2 inline-flex items-center gap-[7px] font-ls-mono text-[11px] text-ls-muted">
            <Dot pulse={pending} />
            {pending ? 'Saving…' : (
              <>
                <span className="lg:hidden">Saved</span>
                <span className="hidden lg:inline">Progress saved</span>
              </>
            )}
          </span>
        </div>

        {/* body */}
        <main className="flex flex-1 justify-center px-[18px] pt-[26px] pb-8 lg:px-14 lg:pt-12 lg:pb-14">
          <div className="w-full max-w-[680px]">
            {step && (
              <div>
                {step === 7 && (
                  <div className="mb-3.5">
                    <OptionalTag />
                  </div>
                )}
                <h1 className="m-0 text-[clamp(34px,3.6vw,52px)] leading-[1.02] font-normal tracking-[-0.05em]">
                  {STEP_COPY[step][0]} <span className="text-ls-soft">{STEP_COPY[step][1]}</span>
                </h1>
                <p className="mt-3.5 max-w-[540px] text-[15px] leading-[1.55] text-ls-muted">{STEP_COPY[step][2]}</p>
              </div>
            )}

            {screen === 1 && <StepServices draft={draft} update={update} />}
            {screen === 2 && <StepClients draft={draft} update={update} />}
            {screen === 3 && <StepArea draft={draft} update={update} />}
            {screen === 4 && <StepSignals draft={draft} update={update} />}
            {screen === 5 && <StepPopularity draft={draft} update={update} />}
            {screen === 6 && <StepOutreach draft={draft} update={update} />}
            {screen === 7 && (
              <StepSkipList
                skip={skip}
                onChange={(patch) => setSkip((s) => ({ ...s, ...patch }))}
                onSkip={skipSkipList}
                disabled={pending}
              />
            )}
            {screen === 'final' && (
              <FinalReview draft={draft} skipCount={skip.saved} pending={pending} onEdit={go} onComplete={complete} />
            )}
          </div>
        </main>

        {/* footer */}
        <div className="sticky bottom-0 z-[5] rounded-b-[10px] border-t border-ls-rule bg-ls-paper lg:rounded-b-2xl">
          <ProfileSheet rows={rows} screen={screen} open={sheetOpen} onToggle={() => setSheetOpen((o) => !o)} />
          {error && (
            <div className="px-4 pt-3 lg:px-7">
              <Notice tone="error">{error}</Notice>
            </div>
          )}
          <div className="flex items-center justify-between gap-2.5 px-4 py-3 lg:px-7">
            {back ? (
              <button type="button" onClick={() => go(back)} disabled={pending} className={outlineButtonClass}>
                <ArrowLeftIcon size={14} />
                Back
              </button>
            ) : (
              <span />
            )}
            {step && (
              <div className="flex items-center gap-2">
                {missing && <span className="hidden text-[12.5px] text-ls-muted lg:inline">{missing}</span>}
                <button
                  type="button"
                  onClick={() => saveStep(step)}
                  disabled={Boolean(missing) || pending}
                  title={missing ?? undefined}
                  className={primaryButtonClass}
                >
                  {pending ? 'Saving…' : step === 7 ? 'Review profile' : 'Continue'}
                  <ArrowRightIcon size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <ProfileAside rows={rows} screen={screen} />
    </div>
  );
}
