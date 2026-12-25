import { createDirectPool } from './db';
import { mockProperties, mockLeads } from '@krato/shared';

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

    for (const p of mockProperties) {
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

    for (const l of mockLeads) {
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
