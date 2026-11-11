import 'server-only';
import { FieldValue } from 'firebase-admin/firestore';
import { getAdminDb } from '@/services/firebase/admin';
import { leadDTOSchema } from '../model/schema';
import { mapLead } from '../lib/mapLead';
import type { Lead, LeadInput, LeadStatus } from '../model/types';

const COLLECTION = 'leads';

function leadsRef() {
  return getAdminDb().collection(COLLECTION);
}

export async function listLeads(limit = 100): Promise<Lead[]> {
  const snapshot = await leadsRef().orderBy('createdAt', 'desc').limit(limit).get();

  return snapshot.docs.map((doc) => mapLead(doc.id, leadDTOSchema.parse(doc.data())));
}

export async function createLead(input: LeadInput, source: string): Promise<string> {
  const ref = await leadsRef().add({
    name: input.name,
    email: input.email,
    phone: input.phone || null,
    message: input.message || null,
    source,
    status: 'new',
    createdAt: FieldValue.serverTimestamp(),
  });

  return ref.id;
}

export async function updateLeadStatus(id: string, status: LeadStatus): Promise<void> {
  await leadsRef().doc(id).update({ status });
}
