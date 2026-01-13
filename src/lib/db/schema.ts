import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';

export const authors = sqliteTable('authors', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  age: integer('age').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

export const blogs = sqliteTable('blogs', {
  id: text('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  description: text('description'),
  content: text('content').notNull(),
  authorId: text('author_id').references(() => authors.id),
  featuredImage: text('featured_image'),
  readingTime: integer('reading_time'),
  publishedAt: integer('published_at', { mode: 'timestamp' }),
  archived: integer('archived', { mode: 'boolean' }).notNull().default(false),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  // SEO fields
  focusKeyword: text('focus_keyword'), // Primary SEO keyword
  keywords: text('keywords'), // Comma-separated secondary keywords
  category: text('category'), // Blog category (e.g., "Digital Marketing", "SEO", "Web Development")
  tags: text('tags'), // Comma-separated topic tags for clustering
  metaRobots: text('meta_robots').default('index, follow'), // index/noindex control
  canonicalUrl: text('canonical_url'), // Custom canonical URL if needed
  ogImage: text('og_image'), // Custom Open Graph image (fallback to featuredImage)
});

// Zod schemas for validation
export const insertAuthorSchema = createInsertSchema(authors, {
  name: (schema) => schema.min(1, 'Name is required').max(100, 'Name too long'),
  age: (schema) => schema.min(1, 'Age must be at least 1').max(150, 'Age must be realistic'),
}).omit({ id: true, createdAt: true, updatedAt: true });

export const selectAuthorSchema = createSelectSchema(authors);

export const insertBlogSchema = createInsertSchema(blogs, {
  title: (schema) => schema.min(1, 'Title is required').max(200, 'Title too long'),
  slug: (schema) => schema.min(1, 'Slug is required'),
  content: (schema) => schema.min(1, 'Content is required'),
}).omit({ id: true, createdAt: true, updatedAt: true });

export const selectBlogSchema = createSelectSchema(blogs);

export const settings = sqliteTable('settings', {
  id: text('id').primaryKey(),
  key: text('key').notNull().unique(),
  value: text('value').notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

export const insertSettingSchema = createInsertSchema(settings, {
  key: (schema) => schema.min(1, 'Key is required'),
  value: (schema) => schema.min(1, 'Value is required'),
}).omit({ id: true, updatedAt: true });

export const selectSettingSchema = createSelectSchema(settings);

export type Setting = typeof settings.$inferSelect;
export type NewSetting = typeof settings.$inferInsert;

export type Author = typeof authors.$inferSelect;
export type NewAuthor = typeof authors.$inferInsert;