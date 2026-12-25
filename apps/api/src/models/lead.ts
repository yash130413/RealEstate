export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'closed';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyId: string;
  propertyTitle: string;
  status: LeadStatus;
  source: string;
  createdAt: string;
}

export interface LeadRow {
  id: string;
  name: string;
  email: string;
  phone: string;
  property_id: string;
  property_title: string;
  status: LeadStatus;
  source: string;
  created_at: string;
}

export const toLead = (row: LeadRow): Lead => ({
  id: row.id,
  name: row.name,
  email: row.email,
  phone: row.phone,
  propertyId: row.property_id,
  propertyTitle: row.property_title,
  status: row.status,
  source: row.source,
  createdAt: row.created_at,
});

export const LEAD_STATUSES: LeadStatus[] = ['new', 'contacted', 'qualified', 'closed'];
