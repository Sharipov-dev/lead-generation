import type { Lead, LeadDTO } from '../model/types';

export function mapLead(id: string, dto: LeadDTO): Lead {
  return {
    id,
    name: dto.name,
    email: dto.email,
    phone: dto.phone,
    message: dto.message,
    source: dto.source,
    status: dto.status,
    createdAt: dto.createdAt.toDate(),
  };
}
