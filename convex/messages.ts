import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const createConversation = mutation({
  args: {
    sessionId: v.string(),
    userEmail: v.optional(v.string()),
    initialMessage: v.object({
      id: v.string(),
      type: v.string(),
      content: v.string(),
      timestamp: v.number(),
    }),
    isBusinessHours: v.boolean(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const conversationId = await ctx.db.insert("conversations", {
      sessionId: args.sessionId,
      userEmail: args.userEmail,
      messages: [args.initialMessage],
      isBusinessHours: args.isBusinessHours,
      createdAt: now,
      updatedAt: now,
    });
    return conversationId;
  },
});

export const addMessage = mutation({
  args: {
    sessionId: v.string(),
    message: v.object({
      id: v.string(),
      type: v.string(),
      content: v.string(),
      timestamp: v.number(),
    }),
  },
  handler: async (ctx, args) => {
    const conversation = await ctx.db
      .query("conversations")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!conversation) {
      throw new Error("Conversation not found");
    }

    await ctx.db.patch(conversation._id, {
      messages: [...conversation.messages, args.message],
      updatedAt: Date.now(),
    });

    return conversation._id;
  },
});

export const getConversation = query({
  args: {
    sessionId: v.string(),
  },
  handler: async (ctx, args) => {
    const conversation = await ctx.db
      .query("conversations")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    return conversation;
  },
});

export const getAllConversations = query({
  args: {},
  handler: async (ctx) => {
    const conversations = await ctx.db
      .query("conversations")
      .withIndex("by_createdAt")
      .order("desc")
      .collect();

    return conversations;
  },
});

// Get conversation by ID
export const getConversationById = query({
  args: {
    conversationId: v.id("conversations"),
  },
  handler: async (ctx, args) => {
    const conversation = await ctx.db.get(args.conversationId);
    return conversation;
  },
});

export const deleteConversation = mutation({
  args: {
    conversationId: v.id("conversations"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.conversationId);
  },
});

// Update user email for a conversation
export const updateUserEmail = mutation({
  args: {
    sessionId: v.string(),
    userEmail: v.string(),
  },
  handler: async (ctx, args) => {
    const conversation = await ctx.db
      .query("conversations")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .first();

    if (!conversation) {
      throw new Error("Conversation not found");
    }

    await ctx.db.patch(conversation._id, {
      userEmail: args.userEmail,
      updatedAt: Date.now(),
    });

    return conversation._id;
  },
});
