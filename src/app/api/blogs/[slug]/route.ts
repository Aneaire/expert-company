import { NextResponse } from "next/server";
import { createClient } from '@libsql/client';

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