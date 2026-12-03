import type { Exclusion, ExclusionDTO, SearchProfile, SearchProfileDTO } from '../model/types';

export function mapSearchProfile(id: string, dto: SearchProfileDTO): SearchProfile {
  // "Anywhere in Canada" was removed: a profile without a concrete area is not finished,
  // so it is sent back to the area step (step 3) instead of the dashboard.
  const hasArea = dto.areas.length > 0;
  return {
    ...dto,
    id,
    currentStep: hasArea ? dto.currentStep : (Math.min(dto.currentStep, 3) as SearchProfile['currentStep']),
    completedAt: hasArea ? (dto.completedAt?.toDate() ?? null) : null,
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
