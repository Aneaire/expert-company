import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// ============ QUERIES ============

// Get all authors
export const getAll = query({
  args: {},
  handler: async (ctx) => {
    const authors = await ctx.db
      .query("authors")
      .withIndex("by_createdAt")
      .order("desc")
      .collect();
    return authors;
  },
});

// Get author by ID
export const getById = query({
  args: {
    id: v.id("authors"),
  },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

// Get author by name
export const getByName = query({
  args: {
    name: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("authors")
      .withIndex("by_name", (q) => q.eq("name", args.name))
      .first();
  },
});

// Get random author
export const getRandom = query({
  args: {},
  handler: async (ctx) => {
    const authors = await ctx.db.query("authors").collect();
    if (authors.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * authors.length);
    return authors[randomIndex];
  },
});

// ============ MUTATIONS ============

// Create a new author
export const create = mutation({
  args: {
    name: v.string(),
    age: v.number(),
    bio: v.optional(v.string()),
    avatar: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    // Check if author with same name exists
    const existing = await ctx.db
      .query("authors")
      .withIndex("by_name", (q) => q.eq("name", args.name))
      .first();

    if (existing) {
      throw new Error(`Author "${args.name}" already exists`);
    }

    const authorId = await ctx.db.insert("authors", {
      name: args.name,
      age: args.age,
      bio: args.bio,
      avatar: args.avatar,
      createdAt: now,
      updatedAt: now,
    });

    return authorId;
  },
});

// Update an author
export const update = mutation({
  args: {
    id: v.id("authors"),
    name: v.optional(v.string()),
    age: v.optional(v.number()),
    bio: v.optional(v.string()),
    avatar: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args;

    const author = await ctx.db.get(id);
    if (!author) throw new Error("Author not found");

    // If updating name, check for duplicates
    if (updates.name && updates.name !== author.name) {
      const existing = await ctx.db
        .query("authors")
        .withIndex("by_name", (q) => q.eq("name", updates.name!))
        .first();

      if (existing) {
        throw new Error(`Author "${updates.name}" already exists`);
      }
    }

    await ctx.db.patch(id, {
      ...updates,
      updatedAt: Date.now(),
    });

    return id;
  },
});

// Delete an author
export const remove = mutation({
  args: {
    id: v.id("authors"),
  },
  handler: async (ctx, args) => {
    // Check if author has any blogs
    const blogs = await ctx.db
      .query("blogs")
      .withIndex("by_authorId", (q) => q.eq("authorId", args.id))
      .first();

    if (blogs) {
      throw new Error("Cannot delete author with existing blogs. Remove or reassign blogs first.");
    }

    await ctx.db.delete(args.id);
    return args.id;
  },
});
