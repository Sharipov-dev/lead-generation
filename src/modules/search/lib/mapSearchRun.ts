import type { PlaceQuota, PlaceQuotaDTO, SearchRun, SearchRunDTO } from '../model/types';

export function mapSearchRun(dto: SearchRunDTO): SearchRun {
  return {
    ...dto,
    createdAt: new Date(dto.createdAt),
    startedAt: dto.startedAt ? new Date(dto.startedAt) : null,
    finishedAt: dto.finishedAt ? new Date(dto.finishedAt) : null,
  };
}

export function mapPlaceQuota(dto: PlaceQuotaDTO): PlaceQuota {
  return { ...dto, periodStart: new Date(dto.periodStart) };
}
