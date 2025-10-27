import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';

export const authors = sqliteTable('authors', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  age: integer('age').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
});

// Zod schemas for validation
export const insertAuthorSchema = createInsertSchema(authors, {
  name: (schema) => schema.min(1, 'Name is required').max(100, 'Name too long'),
  age: (schema) => schema.min(1, 'Age must be at least 1').max(150, 'Age must be realistic'),
}).omit({ id: true, createdAt: true, updatedAt: true });

export const selectAuthorSchema = createSelectSchema(authors);

export type Author = typeof authors.$inferSelect;
export type NewAuthor = typeof authors.$inferInsert;