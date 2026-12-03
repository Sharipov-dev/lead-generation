import type { Candidate, CandidateDTO, Search, SearchDTO } from '../model/types';

export function mapSearch(id: string, dto: SearchDTO): Search {
  return {
    ...dto,
    id,
    createdAt: dto.createdAt.toDate(),
    startedAt: dto.startedAt?.toDate() ?? null,
    finishedAt: dto.finishedAt?.toDate() ?? null,
    updatedAt: dto.updatedAt.toDate(),
  };
}

export function mapCandidate(id: string, dto: CandidateDTO): Candidate {
  return {
    ...dto,
    id,
    createdAt: dto.createdAt.toDate(),
    updatedAt: dto.updatedAt.toDate(),
  };
}
