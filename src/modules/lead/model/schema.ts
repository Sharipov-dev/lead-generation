import { Timestamp } from 'firebase-admin/firestore';
import { z } from 'zod';
import { LEAD_STATUSES } from './types';

/** Validates raw Firestore document data before it is mapped to a UI model. */
export const leadDTOSchema = z.object({
  name: z.string(),
  email: z.string(),
  phone: z.string().nullable(),
  message: z.string().nullable(),
  source: z.string(),
  status: z.enum(LEAD_STATUSES),
  createdAt: z.instanceof(Timestamp),
});

/** Validates user input from the lead capture form. */
export const leadInputSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.email('Please enter a valid email'),
  phone: z.string().trim().max(30).optional(),
  message: z.string().trim().max(2000).optional(),
});

export const leadStatusSchema = z.enum(LEAD_STATUSES);
