import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

// Create Convex client for build time / server-side operations
function createConvexClient() {
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!convexUrl) {
    throw new Error('NEXT_PUBLIC_CONVEX_URL environment variable not found');
  }
  return new ConvexHttpClient(convexUrl);
}

// Get all published blogs for static generation
export async function getAllPublishedBlogs() {
  const convex = createConvexClient();

  try {
    const blogs = await convex.query(api.blogs.getAllPublished, {});
    return blogs;
  } catch (error) {
    console.error('Error fetching blogs for static generation:', error);
    throw new Error('Failed to fetch blogs during build');
  }
}

// Get a single blog by slug for static generation
export async function getBlogBySlug(slug: string) {
  const convex = createConvexClient();

  try {
    const blog = await convex.query(api.blogs.getBySlug, { slug });
    return blog;
  } catch (error) {
    console.error(`Error fetching blog with slug ${slug}:`, error);
    throw new Error(`Failed to fetch blog ${slug} during build`);
  }
}

// Get all blog slugs for static params generation
export async function getAllBlogSlugs() {
  const convex = createConvexClient();

  try {
    const slugs = await convex.query(api.blogs.getAllSlugs, {});
    return slugs;
  } catch (error) {
    console.error('Error fetching blog slugs for static generation:', error);
    throw new Error('Failed to fetch blog slugs during build');
  }
}

// Get related blogs
export async function getRelatedBlogs(slug: string, category?: string | null, focusKeyword?: string | null) {
  const convex = createConvexClient();

  try {
    const related = await convex.query(api.blogs.getRelated, {
      slug,
      category: category || undefined,
      focusKeyword: focusKeyword || undefined,
      limit: 3
    });
    return related;
  } catch (error) {
    console.error('Error fetching related blogs:', error);
    return [];
  }
}
