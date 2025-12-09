import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import { blogs, authors } from './schema';
import { eq } from 'drizzle-orm';

// Create database connection for build time
function createBuildDb() {
  if (!process.env.TURSO_DATABASE_URL || !process.env.TURSO_AUTH_TOKEN) {
    throw new Error('Database environment variables not found during build');
  }

  const client = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
  });

  return drizzle(client, { schema: { blogs, authors } });
}

// Get all published blogs for static generation
export async function getAllPublishedBlogs() {
  const db = createBuildDb();

  try {
    const result = await db
      .select({
        slug: blogs.slug,
        title: blogs.title,
        description: blogs.description,
        content: blogs.content,
        authorId: blogs.authorId,
        featuredImage: blogs.featuredImage,
        readingTime: blogs.readingTime,
        publishedAt: blogs.publishedAt,
        createdAt: blogs.createdAt,
        updatedAt: blogs.updatedAt,
      })
      .from(blogs)
      .where(eq(blogs.archived, false))
      .orderBy(blogs.publishedAt);

    return result;
  } catch (error) {
    console.error('Error fetching blogs for static generation:', error);
    throw new Error('Failed to fetch blogs during build');
  }
}

// Get a single blog by slug for static generation
export async function getBlogBySlug(slug: string) {
  const db = createBuildDb();

  try {
    const result = await db
      .select({
        id: blogs.id,
        slug: blogs.slug,
        title: blogs.title,
        description: blogs.description,
        content: blogs.content,
        authorId: blogs.authorId,
        featuredImage: blogs.featuredImage,
        readingTime: blogs.readingTime,
        publishedAt: blogs.publishedAt,
        createdAt: blogs.createdAt,
        updatedAt: blogs.updatedAt,
        author: {
          id: authors.id,
          name: authors.name,
        },
      })
      .from(blogs)
      .leftJoin(authors, eq(blogs.authorId, authors.id))
      .where(eq(blogs.slug, slug))
      .limit(1);

    if (result.length === 0) {
      return null;
    }

    return result[0];
  } catch (error) {
    console.error(`Error fetching blog with slug ${slug}:`, error);
    throw new Error(`Failed to fetch blog ${slug} during build`);
  }
}

// Get all blog slugs for static params generation
export async function getAllBlogSlugs() {
  const db = createBuildDb();

  try {
    const result = await db
      .select({
        slug: blogs.slug,
      })
      .from(blogs)
      .where(eq(blogs.archived, false));

    return result.map(blog => ({ slug: blog.slug }));
  } catch (error) {
    console.error('Error fetching blog slugs for static generation:', error);
    throw new Error('Failed to fetch blog slugs during build');
  }
}