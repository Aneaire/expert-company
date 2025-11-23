import { NextResponse } from "next/server";
import { createClient } from '@libsql/client';

export async function GET() {
  try {
    const client = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN
    });

    const result = await client.execute(`
      SELECT
        b.slug,
        b.title,
        b.description,
        b.created_at as createdAt,
        a.name as author,
        b.featured_image as featuredImage,
        b.reading_time as readingTime
      FROM blogs b
      LEFT JOIN authors a ON b.author_id = a.id
      ORDER BY b.created_at DESC
    `);

    const blogPosts = result.rows.map(row => ({
      slug: row.slug as string,
      title: row.title as string,
      description: row.description as string,
      createdAt: new Date((row.createdAt as number) * 1000).toISOString(),
      author: row.author as string,
      featuredImage: row.featuredImage as string,
      readingTime: row.readingTime as number,
    }));

    return NextResponse.json(blogPosts);
  } catch (error) {
    console.error("Error reading blogs from database:", error);
    return NextResponse.json({ error: "Failed to load blogs" }, { status: 500 });
  }
}