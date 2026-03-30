import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import * as schema from './schema';

const libsql = createClient({
  url: process.env.TURSO_DATABASE_URL || 'file:local.db',
  authToken: process.env.TURSO_AUTH_TOKEN,
});

export const db = drizzle(libsql, { schema });

export { getAllPublishedBlogs, getBlogBySlug, getAllBlogSlugs, getRelatedBlogs } from './build-utils';
