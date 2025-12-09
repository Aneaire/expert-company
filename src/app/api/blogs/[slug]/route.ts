import { NextResponse } from "next/server";
import { createClient } from '@libsql/client';
import { revalidatePath } from 'next/cache';

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { slug } = await params;

    const client = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN
    });

    const result = await client.execute({
      sql: `SELECT content, title FROM blogs WHERE slug = ? LIMIT 1`,
      args: [slug]
    });

    if (result.rows.length === 0) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    const blog = result.rows[0];

    return NextResponse.json({
      content: blog.content as string,
      title: blog.title as string
    });
  } catch (error) {
    console.error("Error reading blog from database:", error);
    return NextResponse.json({ error: "Failed to load blog" }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const body = await request.json();
    const { content } = body;

    if (!content || typeof content !== 'string') {
      return NextResponse.json({ error: "Content is required and must be a string" }, { status: 400 });
    }

    const client = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN
    });

    // First check if blog exists
    const checkResult = await client.execute({
      sql: `SELECT id FROM blogs WHERE slug = ? LIMIT 1`,
      args: [slug]
    });

    if (checkResult.rows.length === 0) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    // Update the blog content
    await client.execute({
      sql: `UPDATE blogs SET content = ?, updated_at = CURRENT_TIMESTAMP WHERE slug = ?`,
      args: [content, slug]
    });

    // Revalidate the specific blog page to reflect changes immediately
    revalidatePath(`/blogs/${slug}`);

    return NextResponse.json({ success: true, message: "Blog updated successfully" });
  } catch (error) {
    console.error("Error updating blog:", error);
    return NextResponse.json({ error: "Failed to update blog" }, { status: 500 });
  }
}