import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Generate a URL-friendly slug from title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 60);
}

// Calculate reading time (approx 200 words per minute)
function calculateReadingTime(content: string): number {
  const wordCount = content.replace(/<[^>]*>/g, "").split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

// ============ QUERIES ============

// Get all published (non-archived) blogs
export const getAllPublished = query({
  args: {},
  handler: async (ctx) => {
    const blogs = await ctx.db
      .query("blogs")
      .withIndex("by_archived", (q) => q.eq("archived", false))
      .order("desc")
      .collect();

    // Fetch author info for each blog
    const blogsWithAuthors = await Promise.all(
      blogs.map(async (blog) => {
        let author = null;
        if (blog.authorId) {
          author = await ctx.db.get(blog.authorId);
        }
        return { ...blog, author };
      })
    );

    return blogsWithAuthors;
  },
});

// Get all blogs (including archived) for admin
export const getAll = query({
  args: {
    includeArchived: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    let blogs;
    if (args.includeArchived) {
      blogs = await ctx.db.query("blogs").order("desc").collect();
    } else {
      blogs = await ctx.db
        .query("blogs")
        .withIndex("by_archived", (q) => q.eq("archived", false))
        .order("desc")
        .collect();
    }

    // Fetch author info for each blog
    const blogsWithAuthors = await Promise.all(
      blogs.map(async (blog) => {
        let author = null;
        if (blog.authorId) {
          author = await ctx.db.get(blog.authorId);
        }
        return { ...blog, author };
      })
    );

    return blogsWithAuthors;
  },
});

// Get blog by slug
export const getBySlug = query({
  args: {
    slug: v.string(),
  },
  handler: async (ctx, args) => {
    const blog = await ctx.db
      .query("blogs")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .first();

    if (!blog) return null;

    // Fetch author info
    let author = null;
    if (blog.authorId) {
      author = await ctx.db.get(blog.authorId);
    }

    return { ...blog, author };
  },
});

// Get blog by ID
export const getById = query({
  args: {
    id: v.id("blogs"),
  },
  handler: async (ctx, args) => {
    const blog = await ctx.db.get(args.id);
    if (!blog) return null;

    let author = null;
    if (blog.authorId) {
      author = await ctx.db.get(blog.authorId);
    }

    return { ...blog, author };
  },
});

// Get all blog slugs (for static generation)
export const getAllSlugs = query({
  args: {},
  handler: async (ctx) => {
    const blogs = await ctx.db
      .query("blogs")
      .withIndex("by_archived", (q) => q.eq("archived", false))
      .collect();

    return blogs.map((blog) => ({ slug: blog.slug }));
  },
});

// Get blogs by category
export const getByCategory = query({
  args: {
    category: v.string(),
  },
  handler: async (ctx, args) => {
    const blogs = await ctx.db
      .query("blogs")
      .withIndex("by_category", (q) => q.eq("category", args.category))
      .filter((q) => q.eq(q.field("archived"), false))
      .order("desc")
      .collect();

    return blogs;
  },
});

// Search blogs by keyword
export const search = query({
  args: {
    query: v.string(),
  },
  handler: async (ctx, args) => {
    const searchTerm = args.query.toLowerCase();
    const allBlogs = await ctx.db
      .query("blogs")
      .withIndex("by_archived", (q) => q.eq("archived", false))
      .collect();

    const filtered = allBlogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(searchTerm) ||
        blog.description?.toLowerCase().includes(searchTerm) ||
        blog.focusKeyword?.toLowerCase().includes(searchTerm) ||
        blog.keywords?.toLowerCase().includes(searchTerm) ||
        blog.category?.toLowerCase().includes(searchTerm)
    );

    return filtered;
  },
});

// Get related blogs (same category or focus keyword)
export const getRelated = query({
  args: {
    slug: v.string(),
    category: v.optional(v.string()),
    focusKeyword: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const limit = args.limit || 3;
    const allBlogs = await ctx.db
      .query("blogs")
      .withIndex("by_archived", (q) => q.eq("archived", false))
      .collect();

    const related = allBlogs
      .filter((blog) => blog.slug !== args.slug)
      .filter((blog) => {
        if (args.category && blog.category === args.category) return true;
        if (args.focusKeyword && blog.focusKeyword === args.focusKeyword) return true;
        if (args.category && blog.category) return blog.category === args.category;
        return false;
      });

    return related.slice(0, limit);
  },
});

// ============ MUTATIONS ============

// Create a new blog
export const create = mutation({
  args: {
    title: v.string(),
    content: v.string(),
    description: v.optional(v.string()),
    authorId: v.optional(v.id("authors")),
    featuredImage: v.optional(v.string()),
    // SEO fields
    focusKeyword: v.optional(v.string()),
    keywords: v.optional(v.string()),
    category: v.optional(v.string()),
    tags: v.optional(v.string()),
    // FAQ fields
    faqs: v.optional(v.array(v.object({
      question: v.string(),
      answer: v.string()
    }))),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    // Generate unique slug
    const baseSlug = generateSlug(args.title);
    let slug = baseSlug;
    let counter = 1;

    // Check for existing slugs and make unique
    while (true) {
      const existing = await ctx.db
        .query("blogs")
        .withIndex("by_slug", (q) => q.eq("slug", slug))
        .first();

      if (!existing) break;

      slug = `${baseSlug}-${counter}`;
      counter++;

      if (counter > 100) {
        slug = `${baseSlug}-${now}`;
        break;
      }
    }

    const readingTime = calculateReadingTime(args.content);

    const blogId = await ctx.db.insert("blogs", {
      slug,
      title: args.title,
      description: args.description || `Blog post about ${args.title}`,
      content: args.content,
      authorId: args.authorId,
      featuredImage: args.featuredImage,
      readingTime,
      publishedAt: now,
      archived: false,
      // SEO fields
      focusKeyword: args.focusKeyword,
      keywords: args.keywords,
      category: args.category,
      tags: args.tags,
      metaRobots: "index, follow",
      // FAQ fields
      faqs: args.faqs,
      createdAt: now,
      updatedAt: now,
    });

    return { blogId, slug };
  },
});

// Update an existing blog
export const update = mutation({
  args: {
    id: v.id("blogs"),
    title: v.optional(v.string()),
    content: v.optional(v.string()),
    description: v.optional(v.string()),
    authorId: v.optional(v.id("authors")),
    featuredImage: v.optional(v.string()),
    // SEO fields
    focusKeyword: v.optional(v.string()),
    keywords: v.optional(v.string()),
    category: v.optional(v.string()),
    tags: v.optional(v.string()),
    metaRobots: v.optional(v.string()),
    canonicalUrl: v.optional(v.string()),
    ogImage: v.optional(v.string()),
    // FAQ fields
    faqs: v.optional(v.array(v.object({
      question: v.string(),
      answer: v.string()
    }))),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;

    const blog = await ctx.db.get(id);
    if (!blog) throw new Error("Blog not found");

    // Recalculate reading time if content changed
    let readingTime = blog.readingTime;
    if (updates.content) {
      readingTime = calculateReadingTime(updates.content);
    }

    await ctx.db.patch(id, {
      ...updates,
      readingTime,
      updatedAt: Date.now(),
    });

    return id;
  },
});

// Update blog by slug
export const updateBySlug = mutation({
  args: {
    slug: v.string(),
    title: v.optional(v.string()),
    content: v.optional(v.string()),
    description: v.optional(v.string()),
    featuredImage: v.optional(v.string()),
    focusKeyword: v.optional(v.string()),
    keywords: v.optional(v.string()),
    category: v.optional(v.string()),
    // FAQ fields
    faqs: v.optional(v.array(v.object({
      question: v.string(),
      answer: v.string()
    }))),
  },
  handler: async (ctx, args) => {
    const { slug, ...updates } = args;

    const blog = await ctx.db
      .query("blogs")
      .withIndex("by_slug", (q) => q.eq("slug", slug))
      .first();

    if (!blog) throw new Error("Blog not found");

    // Recalculate reading time if content changed
    let readingTime = blog.readingTime;
    if (updates.content) {
      readingTime = calculateReadingTime(updates.content);
    }

    await ctx.db.patch(blog._id, {
      ...updates,
      readingTime,
      updatedAt: Date.now(),
    });

    return blog._id;
  },
});

// Archive a blog (soft delete)
export const archive = mutation({
  args: {
    id: v.id("blogs"),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      archived: true,
      updatedAt: Date.now(),
    });
    return args.id;
  },
});

// Unarchive a blog
export const unarchive = mutation({
  args: {
    id: v.id("blogs"),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.id, {
      archived: false,
      updatedAt: Date.now(),
    });
    return args.id;
  },
});

// Bulk archive blogs
export const bulkArchive = mutation({
  args: {
    ids: v.array(v.id("blogs")),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    await Promise.all(
      args.ids.map((id) =>
        ctx.db.patch(id, {
          archived: true,
          updatedAt: now,
        })
      )
    );
    return args.ids.length;
  },
});

// Delete a blog permanently
export const remove = mutation({
  args: {
    id: v.id("blogs"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
    return args.id;
  },
});

// Bulk delete blogs
export const bulkDelete = mutation({
  args: {
    ids: v.array(v.id("blogs")),
  },
  handler: async (ctx, args) => {
    await Promise.all(args.ids.map((id) => ctx.db.delete(id)));
    return args.ids.length;
  },
});
