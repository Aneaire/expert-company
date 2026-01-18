import { v } from "convex/values"
import { mutation, query } from "./_generated/server"

// Create a new email submission record
export const createSubmission = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    message: v.string(),
    consultationType: v.optional(v.string()),
    subject: v.optional(v.string()),
    status: v.string(),
    emailSentToSupport: v.boolean(),
    emailSentToUser: v.boolean(),
    errorMessage: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const submissionId = await ctx.db.insert("emailSubmissions", {
      name: args.name,
      email: args.email,
      message: args.message,
      consultationType: args.consultationType,
      subject: args.subject,
      status: args.status,
      emailSentToSupport: args.emailSentToSupport,
      emailSentToUser: args.emailSentToUser,
      errorMessage: args.errorMessage,
      createdAt: Date.now(),
    })
    return submissionId
  },
})

// Update submission status (e.g., after email is sent)
export const updateSubmissionStatus = mutation({
  args: {
    id: v.id("emailSubmissions"),
    status: v.string(),
    emailSentToSupport: v.optional(v.boolean()),
    emailSentToUser: v.optional(v.boolean()),
    errorMessage: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...updates } = args
    const cleanUpdates: Record<string, unknown> = { status: updates.status }

    if (updates.emailSentToSupport !== undefined) {
      cleanUpdates.emailSentToSupport = updates.emailSentToSupport
    }
    if (updates.emailSentToUser !== undefined) {
      cleanUpdates.emailSentToUser = updates.emailSentToUser
    }
    if (updates.errorMessage !== undefined) {
      cleanUpdates.errorMessage = updates.errorMessage
    }

    await ctx.db.patch(id, cleanUpdates)
  },
})

// Get all email submissions (for admin view)
export const getAllSubmissions = query({
  args: {},
  handler: async (ctx) => {
    const submissions = await ctx.db
      .query("emailSubmissions")
      .withIndex("by_createdAt")
      .order("desc")
      .collect()
    return submissions
  },
})

// Get submissions by status
export const getSubmissionsByStatus = query({
  args: { status: v.string() },
  handler: async (ctx, args) => {
    const submissions = await ctx.db
      .query("emailSubmissions")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .order("desc")
      .collect()
    return submissions
  },
})

// Delete a submission
export const deleteSubmission = mutation({
  args: { id: v.id("emailSubmissions") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id)
  },
})
