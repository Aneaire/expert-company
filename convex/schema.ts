import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // Authors table
  authors: defineTable({
    name: v.string(),
    age: v.number(),
    bio: v.optional(v.string()),
    avatar: v.optional(v.string()),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_name", ["name"])
    .index("by_createdAt", ["createdAt"]),

  // Blogs table with SEO fields
  blogs: defineTable({
    slug: v.string(),
    title: v.string(),
    description: v.optional(v.string()),
    content: v.string(),
    authorId: v.optional(v.id("authors")),
    featuredImage: v.optional(v.string()),
    readingTime: v.optional(v.number()),
    publishedAt: v.optional(v.number()),
    archived: v.boolean(),
    // SEO fields
    focusKeyword: v.optional(v.string()),
    keywords: v.optional(v.string()), // Comma-separated
    category: v.optional(v.string()),
    tags: v.optional(v.string()), // Comma-separated
    metaRobots: v.optional(v.string()), // "index, follow" etc.
    canonicalUrl: v.optional(v.string()),
    ogImage: v.optional(v.string()),
    // FAQ fields for SEO (FAQPage schema, featured snippets)
    faqs: v.optional(v.array(v.object({
      question: v.string(),
      answer: v.string()
    }))),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_slug", ["slug"])
    .index("by_archived", ["archived"])
    .index("by_category", ["category"])
    .index("by_publishedAt", ["publishedAt"])
    .index("by_authorId", ["authorId"]),

  conversations: defineTable({
    sessionId: v.string(),
    userEmail: v.optional(v.string()), // Optional email for notifications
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
    .index("by_createdAt", ["createdAt"])
    .index("by_userEmail", ["userEmail"]),

  consultations: defineTable({
    // Consultation type info
    consultationType: v.string(), // e.g., "transformation", "marketing"
    consultationTitle: v.string(), // e.g., "Business Transformation Call"
    framework: v.string(), // e.g., "OPS Architect™"
    duration: v.string(), // e.g., "45 minutes"

    // Contact Info
    name: v.string(),
    email: v.string(),
    company: v.optional(v.string()),
    phone: v.optional(v.string()),

    // Scheduling
    preferredDate: v.string(),
    preferredTime: v.string(),
    timezone: v.string(), // e.g., "America/New_York"

    // Message (required)
    message: v.string(),

    // Status management
    status: v.string(), // "pending" | "confirmed" | "completed" | "cancelled"
    adminNotes: v.optional(v.string()),

    // For future email notification integration
    emailNotificationSent: v.optional(v.boolean()),
    confirmationEmailSent: v.optional(v.boolean()),

    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_status", ["status"])
    .index("by_createdAt", ["createdAt"])
    .index("by_email", ["email"]),
});
