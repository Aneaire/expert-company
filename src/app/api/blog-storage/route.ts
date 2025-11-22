import { createClient } from '@libsql/client';
import { NextResponse } from 'next/server';
import { auth, clerkClient } from '@clerk/nextjs/server';

export async function GET() {
  try {
    // Check authentication and admin role
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Check if user has admin role
    const clerk = await clerkClient();
    const user = await clerk.users.getUser(userId);

    if (user.publicMetadata?.role !== 'admin') {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      );
    }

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