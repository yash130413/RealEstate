import type { Property } from '@krato/shared';

export interface PropertyRow {
  id: string;
  title: string;
  description: string;
  type: Property['type'];
  status: string;
  price: string | number;
  area: string | number;
  city: string;
  address: string;
  bedrooms: number | null;
  bathrooms: number | null;
  images: string[] | null;
  builder_id: string;
  builder_name: string;
  features: string[] | null;
  roi: string | number | null;
  expected_returns: string | number | null;
  created_at: string;
  updated_at: string;
}

const asStatus = (value: string): Property['status'] => {
  if (value === 'sold' || value === 'reserved') return value;
  return 'available';
};

export const toProperty = (row: PropertyRow): Property => ({
  id: row.id,
  title: row.title,
  description: row.description,
  type: row.type,
  status: asStatus(row.status),
  price: Number(row.price),
  area: Number(row.area),
  location: {
    city: row.city,
    address: row.address,
  },
  bedrooms: row.bedrooms !== null ? Number(row.bedrooms) : undefined,
  bathrooms: row.bathrooms !== null ? Number(row.bathrooms) : undefined,
  images: Array.isArray(row.images) ? row.images : [],
  builder: {
    id: row.builder_id,
    name: row.builder_name,
  },
  features: Array.isArray(row.features) ? row.features : [],
  roi: row.roi !== null ? Number(row.roi) : undefined,
  expectedReturns: row.expected_returns !== null ? Number(row.expected_returns) : undefined,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export interface CreatePropertyInput {
  title: string;
  description?: string;
  type?: Property['type'];
  price: number;
  area: number;
  city: string;
  address?: string;
  builderId: string;
  builderName: string;
}
