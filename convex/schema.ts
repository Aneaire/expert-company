import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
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
