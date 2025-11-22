import { createClient } from '@libsql/client';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const client = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN
    });

    // Get a sample blog to show storage format
    const result = await client.execute(`
      SELECT id, slug, title, content, created_at
      FROM blogs
      ORDER BY created_at DESC
      LIMIT 1
    `);

    if (result.rows.length === 0) {
      return NextResponse.json({ message: "No blogs found" });
    }

    const blog = result.rows[0];

    return NextResponse.json({
      storage_format: {
        id: blog.id,
        slug: blog.slug,
        title: blog.title,
        content_preview: (blog.content as string).substring(0, 200) + "...",
        content_length: (blog.content as string).length,
        created_at: blog.created_at,
        storage_type: "TEXT field in SQLite",
        rendering_method: "dangerouslySetInnerHTML"
      },
      raw_content_sample: (blog.content as string).substring(0, 500)
    });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Failed to fetch blog storage info' }, { status: 500 });
  }
}