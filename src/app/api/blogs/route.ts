import { NextResponse } from "next/server";
import { createClient } from '@libsql/client';
import { revalidatePath } from 'next/cache';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeArchived = searchParams.get('includeArchived') === 'true';

    const client = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN
    });

    // Try query with archived column first, fallback if column doesn't exist
    let result;
    try {
      const query = `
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
      `;
      result = await client.execute({ sql: query, args: [] });
    } catch (error) {
      // Fallback query without archived field
      const fallbackQuery = `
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
      `;
      result = await client.execute({ sql: fallbackQuery, args: [] });
    }

    const blogPosts = result.rows.map(row => ({
      slug: row.slug as string,
      title: row.title as string,
      description: row.description as string,
      createdAt: new Date((row.createdAt as number) * 1000).toISOString(),
      archived: (row as any).archived !== undefined ? Boolean((row as any).archived) : false,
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

    // Update each blog individually to ensure it works
    try {
      const archivedValue = action === 'archive' ? 1 : 0;
      let updatedCount = 0;

      for (const slug of slugs) {
        const result = await client.execute({
          sql: `UPDATE blogs SET archived = ?, updated_at = CURRENT_TIMESTAMP WHERE slug = ?`,
          args: [archivedValue, slug]
        });
        if (result.rowsAffected && result.rowsAffected > 0) {
          updatedCount++;
        }
      }

      if (updatedCount === 0) {
        return NextResponse.json({
          error: "No blogs were updated. Please check the slugs."
        }, { status: 400 });
      }
    } catch (error) {
      console.error('Archive error:', error);
      // If archived column doesn't exist, return error for archive operations
      return NextResponse.json({
        error: "Archive functionality not available. Please run database migrations."
      }, { status: 400 });
    }

    // Revalidate blog pages to reflect changes immediately
    slugs.forEach(slug => {
      revalidatePath(`/blogs/${slug}`);
    });
    revalidatePath('/blogs');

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

    // Revalidate blog pages to reflect deletions immediately
    revalidatePath('/blogs');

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