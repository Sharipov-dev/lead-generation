import type { Exclusion, ExclusionDTO, SearchProfile, SearchProfileDTO } from '../model/types';

export function mapSearchProfile(id: string, dto: SearchProfileDTO): SearchProfile {
  return {
    ...dto,
    id,
    completedAt: dto.completedAt?.toDate() ?? null,
    createdAt: dto.createdAt.toDate(),
    updatedAt: dto.updatedAt.toDate(),
  };
}

export function mapExclusion(id: string, dto: ExclusionDTO): Exclusion {
  return {
    ...dto,
    id,
    createdAt: dto.createdAt.toDate(),
  };
}
