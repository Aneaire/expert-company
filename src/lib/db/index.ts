import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema';

// Create SQLite database connection
const client = createClient({
  url: 'file:./sqlite.db',
});

// Create Drizzle instance
export const db = drizzle(client, { schema });

export * from './schema';