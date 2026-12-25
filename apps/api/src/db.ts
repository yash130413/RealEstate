import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import { Pool } from 'pg';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootEnvLocal = path.resolve(__dirname, '../../../.env.local');
const rootEnv = path.resolve(__dirname, '../../../.env');

dotenv.config({ path: '.env.local' });
dotenv.config({ path: rootEnvLocal });
dotenv.config();
dotenv.config({ path: rootEnv });

const pooledUrl = process.env.DATABASE_URL;
if (!pooledUrl) {
  throw new Error('DATABASE_URL is missing. Run `neon deploy` or `neon env pull` first.');
}

export const pool = new Pool({
  connectionString: pooledUrl,
  ssl: { rejectUnauthorized: false },
  max: 10,
});

export const createDirectPool = () => {
  const directUrl = process.env.DATABASE_URL_UNPOOLED || pooledUrl;
  return new Pool({
    connectionString: directUrl,
    ssl: { rejectUnauthorized: false },
    max: 2,
  });
};
