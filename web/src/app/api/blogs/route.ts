import { NextResponse } from "next/server";
import { revalidatePath } from 'next/cache';
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeArchived = searchParams.get('includeArchived') === 'true';

    const blogs = await convex.query(api.blogs.getAll, { includeArchived });

    // Transform to match expected format
    const blogPosts = blogs.map(blog => ({
      _id: blog._id,
      slug: blog.slug,
      title: blog.title,
      description: blog.description,
      createdAt: new Date(blog.createdAt).toISOString(),
      archived: blog.archived,
      author: blog.author?.name || null,
      authorId: blog.authorId,
      featuredImage: blog.featuredImage,
      readingTime: blog.readingTime,
      // SEO fields
      focusKeyword: blog.focusKeyword,
      keywords: blog.keywords,
      category: blog.category,
    }));

    return NextResponse.json(blogPosts);
  } catch (error) {
    console.error("Error reading blogs from Convex:", error);
    return NextResponse.json({ error: "Failed to load blogs" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { slugs, ids, action } = body;

    // Support both slugs (for backwards compatibility) and ids
    const blogIds = ids as Id<"blogs">[] | undefined;

    if ((!slugs || !Array.isArray(slugs) || slugs.length === 0) && 
        (!blogIds || !Array.isArray(blogIds) || blogIds.length === 0)) {
      return NextResponse.json({ error: "slugs or ids array is required" }, { status: 400 });
    }

    if (!action || !['archive', 'unarchive'].includes(action)) {
      return NextResponse.json({ error: "action must be 'archive' or 'unarchive'" }, { status: 400 });
    }

    let processedCount = 0;

    if (blogIds && blogIds.length > 0) {
      // Use IDs directly
      if (action === 'archive') {
        processedCount = await convex.mutation(api.blogs.bulkArchive, { ids: blogIds });
      } else {
        // Unarchive each one
        for (const id of blogIds) {
          await convex.mutation(api.blogs.unarchive, { id });
          processedCount++;
        }
      }
    } else if (slugs && slugs.length > 0) {
      // Lookup by slug and archive/unarchive
      for (const slug of slugs) {
        const blog = await convex.query(api.blogs.getBySlug, { slug });
        if (blog) {
          if (action === 'archive') {
            await convex.mutation(api.blogs.archive, { id: blog._id });
          } else {
            await convex.mutation(api.blogs.unarchive, { id: blog._id });
          }
          processedCount++;
        }
      }
    }

    if (processedCount === 0) {
      return NextResponse.json({
        error: "No blogs were updated. Please check the slugs or ids."
      }, { status: 400 });
    }

    // Revalidate blog pages
    if (slugs) {
      slugs.forEach((slug: string) => {
        revalidatePath(`/blogs/${slug}`);
      });
    }
    revalidatePath('/blogs');

    return NextResponse.json({
      success: true,
      message: `${processedCount} blogs ${action}d successfully`,
      count: processedCount
    });
  } catch (error) {
    console.error("Error updating blogs:", error);
    return NextResponse.json({ error: "Failed to update blogs" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const { slugs, ids } = body;

    const blogIds = ids as Id<"blogs">[] | undefined;

    if ((!slugs || !Array.isArray(slugs) || slugs.length === 0) && 
        (!blogIds || !Array.isArray(blogIds) || blogIds.length === 0)) {
      return NextResponse.json({ error: "slugs or ids array is required" }, { status: 400 });
    }

    let deletedCount = 0;

    if (blogIds && blogIds.length > 0) {
      deletedCount = await convex.mutation(api.blogs.bulkDelete, { ids: blogIds });
    } else if (slugs && slugs.length > 0) {
      for (const slug of slugs) {
        const blog = await convex.query(api.blogs.getBySlug, { slug });
        if (blog) {
          await convex.mutation(api.blogs.remove, { id: blog._id });
          deletedCount++;
        }
      }
    }

    // Revalidate blog pages
    revalidatePath('/blogs');

    return NextResponse.json({
      success: true,
      message: `${deletedCount} blogs deleted successfully`,
      count: deletedCount
    });
  } catch (error) {
    console.error("Error deleting blogs:", error);
    return NextResponse.json({ error: "Failed to delete blogs" }, { status: 500 });
  }
}
