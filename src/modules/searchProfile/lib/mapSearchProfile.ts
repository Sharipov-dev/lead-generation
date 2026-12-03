import type { Exclusion, ExclusionDTO, SearchProfile, SearchProfileDTO } from '../model/types';

export function mapSearchProfile(dto: SearchProfileDTO): SearchProfile {
  // "Anywhere in Canada" was removed: a profile without a concrete area is not finished,
  // so it is sent back to the area step (step 3) instead of the dashboard.
  const hasArea = dto.areas.length > 0;
  return {
    ...dto,
    currentStep: hasArea ? dto.currentStep : (Math.min(dto.currentStep, 3) as SearchProfile['currentStep']),
    completedAt: hasArea && dto.completedAt ? new Date(dto.completedAt) : null,
    createdAt: new Date(dto.createdAt),
    updatedAt: new Date(dto.updatedAt),
  };
}

export function mapExclusion(dto: ExclusionDTO): Exclusion {
  return {
    ...dto,
    createdAt: new Date(dto.createdAt),
  };
}
