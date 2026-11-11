import { CHANNEL_OPTIONS } from '../model/catalog';
import { toggleIn } from '../lib/onboardingDraft';
import { ChatIcon, MailIcon, PhoneIcon } from './OnboardingIcons';
import { Notice, SelectCard, type StepProps } from './OnboardingControls';
import type { OutreachChannel } from '../model/types';

const CHANNEL_ICONS: Record<OutreachChannel, typeof MailIcon> = { email: MailIcon, phone: PhoneIcon, dm: ChatIcon };

/** Step 6 · How do you reach out? */
export function StepOutreach({ draft, update }: StepProps) {
  const emailOnly = draft.channels.length === 1 && draft.channels[0] === 'email';

  return (
    <div className="mt-9 flex flex-col gap-[18px]">
      <div role="group" aria-label="Outreach channels" className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-2.5">
        {CHANNEL_OPTIONS.map((c) => {
          const Icon = CHANNEL_ICONS[c.id];
          return (
            <SelectCard
              key={c.id}
              selected={draft.channels.includes(c.id)}
              onClick={() => update({ channels: toggleIn(draft.channels, c.id) })}
              title={c.title}
              sub={c.sub}
              icon={
                <span aria-hidden="true" className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-md bg-ls-plum text-white">
                  <Icon size={17} />
                </span>
              }
            />
          );
        })}
      </div>
      {emailOnly && <Notice tone="info">We&apos;ll only show businesses where we found an email address.</Notice>}
    </div>
  );
}
