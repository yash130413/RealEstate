export type UserRole = 'builder' | 'broker' | 'investor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  type: 'apartment' | 'villa' | 'commercial' | 'plot';
  status: 'available' | 'sold' | 'reserved';
  price: number;
  area: number;
  location: {
    city: string;
    address: string;
    coordinates?: { lat: number; lng: number };
  };
  bedrooms?: number;
  bathrooms?: number;
  images: string[];
  builder: {
    id: string;
    name: string;
    logo?: string;
  };
  features: string[];
  roi?: number;
  expectedReturns?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  propertyId: string;
  propertyTitle: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted';
  source: string;
  createdAt: string;
}

export interface SavedProperty {
  propertyId: string;
  savedAt: string;
}
