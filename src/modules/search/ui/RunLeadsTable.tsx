'use client';

import { useState } from 'react';
import { externalUrl, placeTags, placeTypeLabel, type TagTone } from '../lib/placeTags';
import type { AiResult, FoundPlace } from '../model/types';

/** Tag colours from the design (`OB_TAGS`). */
const TAG_TONES: Record<TagTone, string> = {
  web: 'bg-[#FBE4D6] text-[#8A3610]',
  rev: 'bg-[#E9E3D6] text-[#5A4D3D]',
  own: 'bg-ls-lilac text-ls-plum',
  tech: 'bg-[#E1E6E9] text-[#36444D]',
};

const COLUMNS = 'grid grid-cols-[minmax(0,1.4fr)_84px_110px_minmax(0,1.9fr)_110px] gap-3.5';

const chipClass = (active: boolean) =>
  `min-h-[30px] cursor-pointer rounded-full border px-[11px] text-[11px] font-medium ${
    active ? 'border-ls-ink bg-ls-ink text-ls-paper' : 'border-[#D6D5CA] bg-white text-[#443D46]'
  }`;

function ratingBar(rating: number): string {
  if (rating >= 4.5) return 'bg-ls-plum';
  if (rating >= 4) return 'bg-ls-soft';
  return 'bg-[#B9B2A8]';
}

const VERDICT_LABELS: Record<AiResult['verdict'], string> = {
  fit: 'Good fit',
  maybe: 'Maybe',
  no_fit: 'Not a fit',
  unknown: 'Not enough info',
};

function scoreTone(score: number): string {
  if (score >= 75) return 'text-ls-plum';
  if (score >= 50) return 'text-ls-ink';
  return 'text-ls-muted';
}

function FitCell({ ai }: { ai: AiResult | null }) {
  if (!ai) return <span className="text-[13px] text-ls-soft">—</span>;
  return (
    <div>
      {ai.score !== null && <span className={`text-lg leading-none font-medium ${scoreTone(ai.score)}`}>{ai.score}</span>}
      <div className="mt-1 font-ls-mono text-[10px] text-ls-muted">{VERDICT_LABELS[ai.verdict]}</div>
    </div>
  );
}

interface RunLeadsTableProps {
  title: string;
  places: FoundPlace[];
}

/**
 * Lead table of a search run (design: Leads). Rows keep the API's order (best fit first, after
 * the AI re-ranking). FIT is the AI score (0–100) with its verdict, WHY THEM the AI's reasons
 * plus what the website check found. The API has no email drafts yet, so the action opens the
 * business on Google Maps.
 */
export function RunLeadsTable({ title, places }: RunLeadsTableProps) {
  const [noWebsiteOnly, setNoWebsiteOnly] = useState(false);
  const year = new Date().getFullYear();
  const rows = noWebsiteOnly ? places.filter((p) => !p.website) : places;

  return (
    <div className="mt-7 overflow-x-auto rounded-[10px] border border-ls-seg bg-[#FBFAF6]">
      <div className="min-w-[860px]">
        <div className="flex items-center justify-between gap-2.5 border-b border-[#E6E5DB] px-4 py-3">
          <span className="text-[13px] font-medium">{title}</span>
          <div className="flex gap-1">
            <button type="button" aria-pressed={!noWebsiteOnly} onClick={() => setNoWebsiteOnly(false)} className={chipClass(!noWebsiteOnly)}>
              Best fit first
            </button>
            <button type="button" aria-pressed={noWebsiteOnly} onClick={() => setNoWebsiteOnly(true)} className={chipClass(noWebsiteOnly)}>
              No website
            </button>
          </div>
        </div>

        <div className={`${COLUMNS} border-b border-[#E6E5DB] px-4 py-[9px] font-ls-mono text-[10px] tracking-[0.05em] text-ls-muted`}>
          <span>BUSINESS</span>
          <span>FIT</span>
          <span>RATING</span>
          <span>WHY THEM</span>
          <span />
        </div>

        {rows.length === 0 && (
          <p className="m-0 px-4 py-8 text-center text-[13px] text-ls-muted">
            {noWebsiteOnly ? 'Every business in this search has a website.' : 'No businesses in this search.'}
          </p>
        )}

        {rows.map((place) => {
          const tags = placeTags(place, year);
          const type = placeTypeLabel(place.primaryType);
          const email = place.site?.emails[0];
          const website = externalUrl(place.website);
          const mapsUrl = externalUrl(place.mapsUri);
          return (
            <div key={place.placeId} className={`${COLUMNS} items-center border-b border-[#EFEEE6] px-4 py-[11px]`}>
              <div className="min-w-0">
                <div className="truncate text-[13.5px]">
                  {website ? (
                    <a href={website} target="_blank" rel="noopener noreferrer" className="text-ls-ink underline-offset-2 hover:underline">
                      {place.name ?? 'Unnamed business'}
                    </a>
                  ) : (
                    (place.name ?? 'Unnamed business')
                  )}
                </div>
                <div className="mt-0.5 truncate text-[11px] text-ls-muted">
                  {[type, place.address].filter(Boolean).join(' · ') || '—'}
                </div>
                {(place.phone || email) && (
                  <div className="mt-0.5 truncate font-ls-mono text-[10.5px] text-ls-soft">
                    {[place.phone, email].filter(Boolean).join(' · ')}
                  </div>
                )}
              </div>

              <FitCell ai={place.ai} />

              <div>
                {place.rating !== null ? (
                  <div className="flex items-center gap-2">
                    <span className="w-[26px] text-sm">{place.rating.toFixed(1)}</span>
                    <span className="h-1 flex-1 overflow-hidden rounded-full bg-[#E6E5DB]">
                      <span className={`block h-full rounded-full ${ratingBar(place.rating)}`} style={{ width: `${(place.rating / 5) * 100}%` }} />
                    </span>
                  </div>
                ) : (
                  <span className="text-[13px] text-ls-soft">No rating</span>
                )}
                {place.userRatingCount !== null && (
                  <div className="mt-0.5 font-ls-mono text-[10px] text-ls-muted">{place.userRatingCount.toLocaleString('en-US')} reviews</div>
                )}
              </div>

              <div className="min-w-0">
                {place.ai && place.ai.reasons.length > 0 && (
                  <ul className="m-0 mb-1.5 list-none p-0">
                    {place.ai.reasons.slice(0, 2).map((reason) => (
                      <li key={reason} className="text-[12px] leading-snug text-[#443D46]">
                        {reason}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap gap-1">
                  {tags.map((t) => (
                    <span key={t.label} className={`rounded-full px-2 py-0.5 text-[11px] ${TAG_TONES[t.tone]}`}>
                      {t.label}
                    </span>
                  ))}
                </div>
              </div>

              {mapsUrl ? (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center justify-center rounded-[3px] bg-ls-plum px-2.5 text-[11px] font-medium whitespace-nowrap text-white no-underline"
                >
                  Open in Maps
                </a>
              ) : (
                <span />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
