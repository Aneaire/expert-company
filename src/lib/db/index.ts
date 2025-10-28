import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema';

// Create database connection
const client = createClient({
  url: process.env.DATABASE_URL || 'file:./sqlite.db',
});

// Create Drizzle instance
export const db = drizzle(client, { schema });

export * from './schema';