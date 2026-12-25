import crypto from 'node:crypto';
import { createDirectPool } from './db';
import type { Property, Lead, UserRole } from '@krato/shared';

const hashPassword = (password: string): string => {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
};

const seedUsers: { id: string; name: string; email: string; password: string; role: UserRole }[] = [
  {
    id: 'demo-builder-1',
    name: 'Prestige Builder',
    email: 'builder@krato.in',
    password: 'Builder@123',
    role: 'builder',
  },
  {
    id: 'demo-broker-1',
    name: 'Krato Broker',
    email: 'broker@krato.in',
    password: 'Broker@123',
    role: 'broker',
  },
  {
    id: 'demo-investor-1',
    name: 'Krato Investor',
    email: 'investor@krato.in',
    password: 'Investor@123',
    role: 'investor',
  },
];

const seedProperties: Property[] = [
  {
    id: '1',
    title: 'Luxury Skyline Apartments',
    description: 'Premium 3BHK apartments with panoramic city views, modern amenities, and smart home integration.',
    type: 'apartment',
    status: 'available',
    price: 12500000,
    area: 1850,
    location: { city: 'Mumbai', address: 'Bandra West, Mumbai' },
    bedrooms: 3,
    bathrooms: 3,
    images: ['https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800'],
    builder: { id: 'b1', name: 'Prestige Group' },
    features: ['Swimming Pool', 'Gym', 'Clubhouse', 'Security', 'Parking'],
    roi: 8.5,
    expectedReturns: 1062500,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'Green Valley Villas',
    description: 'Spacious 4BHK independent villas surrounded by nature with private gardens and premium finishes.',
    type: 'villa',
    status: 'available',
    price: 28000000,
    area: 3200,
    location: { city: 'Bangalore', address: 'Whitefield, Bangalore' },
    bedrooms: 4,
    bathrooms: 4,
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'],
    builder: { id: 'b2', name: 'Sobha Limited' },
    features: ['Private Garden', 'Home Theater', 'Servant Quarter', 'Solar Panels'],
    roi: 7.2,
    expectedReturns: 2016000,
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z',
  },
  {
    id: '3',
    title: 'Tech Park Commercial Space',
    description: 'Grade A commercial office space in prime IT corridor with modern infrastructure.',
    type: 'commercial',
    status: 'available',
    price: 45000000,
    area: 5000,
    location: { city: 'Pune', address: 'Hinjewadi Phase 1, Pune' },
    images: ['https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800'],
    builder: { id: 'b3', name: 'DLF Limited' },
    features: ['24/7 Security', 'Power Backup', 'Cafeteria', 'Ample Parking'],
    roi: 9.5,
    expectedReturns: 4275000,
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
  },
  {
    id: '4',
    title: 'Riverside Residency',
    description: 'Elegant 2BHK apartments with river views and world-class amenities.',
    type: 'apartment',
    status: 'available',
    price: 8500000,
    area: 1200,
    location: { city: 'Hyderabad', address: 'Gachibowli, Hyderabad' },
    bedrooms: 2,
    bathrooms: 2,
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'],
    builder: { id: 'b1', name: 'Prestige Group' },
    features: ['Jogging Track', 'Kids Play Area', 'Yoga Deck', 'Landscaped Gardens'],
    roi: 7.8,
    expectedReturns: 663000,
    createdAt: '2024-01-18T10:00:00Z',
    updatedAt: '2024-01-18T10:00:00Z',
  },
  {
    id: '5',
    title: 'Premium Plot - Gated Community',
    description: 'Residential plot in gated community with all modern infrastructure and utilities.',
    type: 'plot',
    status: 'available',
    price: 15000000,
    area: 2400,
    location: { city: 'Chennai', address: 'OMR, Chennai' },
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'],
    builder: { id: 'b4', name: 'Brigade Group' },
    features: ['Gated Security', 'Underground Utilities', 'Wide Roads', 'Clubhouse Access'],
    roi: 12.0,
    expectedReturns: 1800000,
    createdAt: '2024-01-12T10:00:00Z',
    updatedAt: '2024-01-12T10:00:00Z',
  },
  {
    id: '6',
    title: 'Urban Heights Tower',
    description: 'Modern 3BHK apartments in the heart of the city with premium specifications.',
    type: 'apartment',
    status: 'available',
    price: 18500000,
    area: 2100,
    location: { city: 'Delhi', address: 'Dwarka, New Delhi' },
    bedrooms: 3,
    bathrooms: 3,
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'],
    builder: { id: 'b2', name: 'Sobha Limited' },
    features: ['Concierge Service', 'Rooftop Lounge', 'EV Charging', 'Smart Locks'],
    roi: 6.9,
    expectedReturns: 1276500,
    createdAt: '2024-01-08T10:00:00Z',
    updatedAt: '2024-01-08T10:00:00Z',
  },
];

const seedLeads: Lead[] = [
  {
    id: 'l1',
    name: 'Rajesh Kumar',
    email: 'rajesh.k@email.com',
    phone: '+91 98765 43210',
    propertyId: '1',
    propertyTitle: 'Luxury Skyline Apartments',
    status: 'new',
    source: 'Website',
    createdAt: '2024-01-22T14:30:00Z',
  },
  {
    id: 'l2',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    phone: '+91 98765 43211',
    propertyId: '2',
    propertyTitle: 'Green Valley Villas',
    status: 'contacted',
    source: 'Referral',
    createdAt: '2024-01-21T10:15:00Z',
  },
  {
    id: 'l3',
    name: 'Amit Patel',
    email: 'amit.p@email.com',
    phone: '+91 98765 43212',
    propertyId: '3',
    propertyTitle: 'Tech Park Commercial Space',
    status: 'qualified',
    source: 'Direct',
    createdAt: '2024-01-20T16:45:00Z',
  },
];

const runMigrations = async () => {
  const directPool = createDirectPool();
  const client = await directPool.connect();

  try {
    await client.query('BEGIN');

    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        role TEXT NOT NULL CHECK (role IN ('builder', 'broker', 'investor')),
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS properties (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        type TEXT NOT NULL CHECK (type IN ('apartment', 'villa', 'commercial', 'plot')),
        status TEXT NOT NULL CHECK (status IN ('available', 'pending', 'sold')),
        price BIGINT NOT NULL,
        area INTEGER NOT NULL,
        city TEXT NOT NULL,
        address TEXT NOT NULL,
        bedrooms INTEGER,
        bathrooms INTEGER,
        images JSONB NOT NULL DEFAULT '[]'::jsonb,
        builder_id TEXT NOT NULL,
        builder_name TEXT NOT NULL,
        features JSONB NOT NULL DEFAULT '[]'::jsonb,
        roi NUMERIC(5, 2),
        expected_returns BIGINT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS leads (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        property_id TEXT NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
        property_title TEXT NOT NULL,
        status TEXT NOT NULL CHECK (status IN ('new', 'contacted', 'qualified', 'closed')),
        source TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    await client.query(`
      CREATE TABLE IF NOT EXISTS saved_properties (
        user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        property_id TEXT NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
        saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        PRIMARY KEY (user_id, property_id)
      );
    `);

    for (const u of seedUsers) {
      await client.query(
        `
        INSERT INTO users (id, name, email, password_hash, role)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (email) DO NOTHING;
        `,
        [u.id, u.name, u.email, hashPassword(u.password), u.role]
      );
    }

    for (const p of seedProperties) {
      await client.query(
        `
        INSERT INTO properties (
          id, title, description, type, status, price, area, city, address,
          bedrooms, bathrooms, images, builder_id, builder_name, features,
          roi, expected_returns, created_at, updated_at
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7, $8, $9,
          $10, $11, $12::jsonb, $13, $14, $15::jsonb,
          $16, $17, $18, $19
        )
        ON CONFLICT (id) DO NOTHING;
        `,
        [
          p.id,
          p.title,
          p.description,
          p.type,
          p.status,
          p.price,
          p.area,
          p.location.city,
          p.location.address,
          p.bedrooms ?? null,
          p.bathrooms ?? null,
          JSON.stringify(p.images),
          p.builder.id,
          p.builder.name,
          JSON.stringify(p.features),
          p.roi ?? null,
          p.expectedReturns ?? null,
          p.createdAt,
          p.updatedAt,
        ]
      );
    }

    for (const l of seedLeads) {
      await client.query(
        `
        INSERT INTO leads (
          id, name, email, phone, property_id, property_title, status, source, created_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        ON CONFLICT (id) DO NOTHING;
        `,
        [
          l.id,
          l.name,
          l.email,
          l.phone,
          l.propertyId,
          l.propertyTitle,
          l.status,
          l.source,
          l.createdAt,
        ]
      );
    }

    await client.query('COMMIT');
    console.log('Migration and seed completed successfully.');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration failed:', err);
    process.exitCode = 1;
  } finally {
    client.release();
    await directPool.end();
  }
};

runMigrations();
