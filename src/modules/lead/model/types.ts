import type { Timestamp } from 'firebase-admin/firestore';

export const LEAD_STATUSES = ['new', 'contacted', 'qualified', 'lost'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

/** Shape of a Firestore document in the `leads` collection. */
export interface LeadDTO {
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  source: string;
  status: LeadStatus;
  createdAt: Timestamp;
}

/** UI model: plain, serializable, with a document id. */
export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string | null;
  source: string;
  status: LeadStatus;
  createdAt: Date;
}

/** Input accepted from the public lead capture form. */
export interface LeadInput {
  name: string;
  email: string;
  phone?: string;
  message?: string;
}
