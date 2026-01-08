import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  conversations: defineTable({
    sessionId: v.string(),
    messages: v.array(
      v.object({
        id: v.string(),
        type: v.string(), // 'user' or 'admin'
        content: v.string(),
        timestamp: v.number(),
        options: v.optional(v.array(v.string())),
      })
    ),
    isBusinessHours: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_sessionId", ["sessionId"])
    .index("by_createdAt", ["createdAt"]),
});
