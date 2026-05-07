import { NextResponse } from "next/server";
import { revalidatePath } from 'next/cache';
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

interface RouteParams {
  params: Promise<{ slug: string }>;
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { slug } = await params;

    const blog = await convex.query(api.blogs.getBySlug, { slug });

    if (!blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    return NextResponse.json({
      _id: blog._id,
      content: blog.content,
      title: blog.title,
      description: blog.description,
      author: blog.author,
      featuredImage: blog.featuredImage,
      readingTime: blog.readingTime,
      publishedAt: blog.publishedAt,
      createdAt: blog.createdAt,
      updatedAt: blog.updatedAt,
      // SEO fields
      focusKeyword: blog.focusKeyword,
      keywords: blog.keywords,
      category: blog.category,
      tags: blog.tags,
    });
  } catch (error) {
    console.error("Error reading blog from Convex:", error);
    return NextResponse.json({ error: "Failed to load blog" }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: RouteParams) {
  try {
    const { slug } = await params;
    const body = await request.json();
    const { content, title, description, focusKeyword, keywords, category } = body;

    if (!content || typeof content !== 'string') {
      return NextResponse.json({ error: "Content is required and must be a string" }, { status: 400 });
    }

    // Check if blog exists
    const blog = await convex.query(api.blogs.getBySlug, { slug });

    if (!blog) {
      return NextResponse.json({ error: "Blog not found" }, { status: 404 });
    }

    // Update the blog content
    await convex.mutation(api.blogs.updateBySlug, {
      slug,
      content,
      title: title || undefined,
      description: description || undefined,
      focusKeyword: focusKeyword || undefined,
      keywords: keywords || undefined,
      category: category || undefined,
    });

    // Revalidate the specific blog page to reflect changes immediately
    revalidatePath(`/blogs/${slug}`);

    return NextResponse.json({ success: true, message: "Blog updated successfully" });
  } catch (error) {
    console.error("Error updating blog:", error);
    return NextResponse.json({ error: "Failed to update blog" }, { status: 500 });
  }
}
