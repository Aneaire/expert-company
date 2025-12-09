import { NextRequest, NextResponse } from "next/server";
import { createClient } from '@libsql/client';
import { v4 as uuidv4 } from "uuid";
import { auth, clerkClient } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';

export async function POST(request: NextRequest) {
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

    const { jsx, title, description, author, image, slug: existingSlug, updateExisting } = await request.json();

    if (!jsx || !title) {
      return NextResponse.json(
        { error: "JSX content and title are required" },
        { status: 400 }
      );
    }

    const client = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN
    });

    let slug: string;

    if (updateExisting && existingSlug) {
      // For updates, use the existing slug
      slug = existingSlug;

      // Verify the blog exists
      const existingBlog = await client.execute({
        sql: `SELECT id FROM blogs WHERE slug = ? LIMIT 1`,
        args: [slug]
      });

      if (existingBlog.rows.length === 0) {
        return NextResponse.json(
          { error: "Blog not found for update" },
          { status: 404 }
        );
      }
    } else {
      // Generate a unique slug based on the title for new blogs
      const baseSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .slice(0, 40); // Leave room for suffix

      slug = baseSlug;
      let counter = 1;

      while (true) {
        const existing = await client.execute({
          sql: `SELECT id FROM blogs WHERE slug = ? LIMIT 1`,
          args: [slug]
        });

        if (existing.rows.length === 0) {
          break; // Slug is unique
        }

        // Add counter to make it unique
        slug = `${baseSlug}-${counter}`;
        counter++;

        // Prevent infinite loop
        if (counter > 100) {
          slug = `${baseSlug}-${Date.now()}`;
          break;
        }
      }
    }

    // Convert JSX to HTML for proper rendering
    const jsxToHtml = (jsxContent: string): string => {
      try {
        let html = jsxContent
          .trim()
          // Remove JSX comments {/* ... */}
          .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
          // Convert className to class
          .replace(/className=/g, 'class=')
          // Convert self-closing tags to proper HTML
          .replace(/<([a-zA-Z][a-zA-Z0-9]*)([^>]*)\/>/g, '<$1$2></$1>')
          // Remove any script tags or dangerous content
          .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
          .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
          // Clean up extra whitespace
          .replace(/\s+/g, ' ')
          .trim();

        // Basic validation - ensure we have proper HTML structure
        if (!html.includes('<article') || !html.includes('</article>')) {
          console.warn('HTML validation: Missing article tags, wrapping content');
          html = `<article class="min-h-screen bg-black relative overflow-hidden isolate">${html}</article>`;
        }

        return html;
      } catch (error) {
        console.error('JSX to HTML conversion error:', error);
        // Return a safe fallback
        return `<article class="min-h-screen bg-black relative overflow-hidden isolate">
<div class="text-gray-300 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
<p class="text-red-400">Content processing failed. Please try regenerating the blog.</p>
</div>
</article>`;
      }
    };

    const validatedJSX = jsxToHtml(jsx);

    // Calculate reading time (rough estimate: 200 words per minute)
    const wordCount = validatedJSX.replace(/<[^>]*>/g, '').split(/\s+/).length;
    const readingTime = Math.max(1, Math.ceil(wordCount / 200));

    const updatedAt = Math.floor(Date.now() / 1000); // Unix timestamp

    console.log(`${updateExisting ? 'Updating' : 'Saving'} blog with slug:`, slug);
    console.log('Content length:', validatedJSX.length);

    if (updateExisting) {
      // Update existing blog
      await client.execute({
        sql: `UPDATE blogs SET
              title = ?,
              description = ?,
              content = ?,
              author_id = ?,
              featured_image = ?,
              reading_time = ?,
              updated_at = ?
              WHERE slug = ?`,
        args: [
          title,
          description || `AI-generated blog post about ${title}`,
          validatedJSX,
          author?.id || null,
          image || null,
          readingTime,
          updatedAt,
          slug
        ]
      });
    } else {
      // Create new blog
      const publishedAt = updatedAt;

      await client.execute({
        sql: `INSERT INTO blogs (id, slug, title, description, content, author_id, featured_image, reading_time, published_at, created_at, updated_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          uuidv4(),
          slug,
          title,
          description || `AI-generated blog post about ${title}`,
          validatedJSX,
          author?.id || null,
          image || null,
          readingTime,
          publishedAt,
          publishedAt,
          publishedAt
        ]
      });
    }

    console.log('Blog saved successfully');

    // Revalidate static pages to make new blog available immediately
    revalidatePath(`/blogs/${slug}`);
    revalidatePath('/blogs');

    return NextResponse.json({
      success: true,
      slug,
      path: `/blogs/${slug}`
    });
  } catch (error) {
    console.error("Error saving blog:", error);
    return NextResponse.json(
      { error: "Failed to save blog" },
      { status: 500 }
    );
  }
}