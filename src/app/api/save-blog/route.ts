import { NextRequest, NextResponse } from "next/server";
import { auth, clerkClient } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

// Convert JSX to HTML for proper rendering
function jsxToHtml(jsxContent: string): string {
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
    return `<article class="min-h-screen bg-black relative overflow-hidden isolate">
<div class="text-gray-300 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
<p class="text-red-400">Content processing failed. Please try regenerating the blog.</p>
</div>
</article>`;
  }
}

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

    const {
      jsx,
      title,
      description,
      author,
      image,
      slug: existingSlug,
      updateExisting,
      focusKeyword,
      keywords,
      category,
      tags,
      faqs
    } = await request.json();

    if (!jsx || !title) {
      return NextResponse.json(
        { error: "JSX content and title are required" },
        { status: 400 }
      );
    }

    const validatedContent = jsxToHtml(jsx);

    console.log(`${updateExisting ? 'Updating' : 'Saving'} blog: ${title}`);
    console.log('Content length:', validatedContent.length);

    let slug: string;

    if (updateExisting && existingSlug) {
      // Update existing blog via Convex
      await convex.mutation(api.blogs.updateBySlug, {
        slug: existingSlug,
        title,
        content: validatedContent,
        description: description || `Blog post about ${title}`,
        featuredImage: image || undefined,
        focusKeyword: focusKeyword || undefined,
        keywords: keywords || undefined,
        category: category || undefined,
        faqs: faqs || undefined,
      });

      slug = existingSlug;
      console.log('Blog updated successfully via Convex');
    } else {
      // Create new blog via Convex
      const result = await convex.mutation(api.blogs.create, {
        title,
        content: validatedContent,
        description: description || `Blog post about ${title}`,
        authorId: author?._id ? author._id as Id<"authors"> : undefined,
        featuredImage: image || undefined,
        focusKeyword: focusKeyword || undefined,
        keywords: keywords || undefined,
        category: category || undefined,
        tags: tags || undefined,
        faqs: faqs || undefined,
      });

      slug = result.slug;
      console.log('Blog created successfully via Convex with slug:', slug);
    }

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
      { error: error instanceof Error ? error.message : "Failed to save blog" },
      { status: 500 }
    );
  }
}
