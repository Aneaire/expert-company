import { NextResponse } from "next/server";
import { createClient } from '@libsql/client';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeArchived = searchParams.get('includeArchived') === 'true';

    const client = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN
    });

    const result = await client.execute({
      sql: `
        SELECT
          b.slug,
          b.title,
          b.description,
          b.created_at as createdAt,
          b.archived,
          a.name as author,
          b.featured_image as featuredImage,
          b.reading_time as readingTime
        FROM blogs b
        LEFT JOIN authors a ON b.author_id = a.id
        ${includeArchived ? '' : 'WHERE b.archived = 0'}
        ORDER BY b.created_at DESC
      `,
      args: []
    });

    const blogPosts = result.rows.map(row => ({
      slug: row.slug as string,
      title: row.title as string,
      description: row.description as string,
      createdAt: new Date((row.createdAt as number) * 1000).toISOString(),
      archived: Boolean(row.archived),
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

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { slugs, action } = body;

    if (!slugs || !Array.isArray(slugs) || slugs.length === 0) {
      return NextResponse.json({ error: "slugs array is required" }, { status: 400 });
    }

    if (!action || !['archive', 'unarchive'].includes(action)) {
      return NextResponse.json({ error: "action must be 'archive' or 'unarchive'" }, { status: 400 });
    }

    const client = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN
    });

    const archivedValue = action === 'archive' ? 1 : 0;
    const placeholders = slugs.map(() => '?').join(',');
    const args = [...slugs, archivedValue];

    await client.execute({
      sql: `UPDATE blogs SET archived = ?, updated_at = CURRENT_TIMESTAMP WHERE slug IN (${placeholders})`,
      args
    });

    return NextResponse.json({
      success: true,
      message: `${slugs.length} blogs ${action}d successfully`,
      count: slugs.length
    });
  } catch (error) {
    console.error("Error updating blogs:", error);
    return NextResponse.json({ error: "Failed to update blogs" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const { slugs } = body;

    if (!slugs || !Array.isArray(slugs) || slugs.length === 0) {
      return NextResponse.json({ error: "slugs array is required" }, { status: 400 });
    }

    const client = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN
    });

    const placeholders = slugs.map(() => '?').join(',');
    const args = slugs;

    await client.execute({
      sql: `DELETE FROM blogs WHERE slug IN (${placeholders})`,
      args
    });

    return NextResponse.json({
      success: true,
      message: `${slugs.length} blogs deleted successfully`,
      count: slugs.length
    });
  } catch (error) {
    console.error("Error deleting blogs:", error);
    return NextResponse.json({ error: "Failed to delete blogs" }, { status: 500 });
  }
}