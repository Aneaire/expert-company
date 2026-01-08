import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Create a new consultation booking
export const createConsultation = mutation({
  args: {
    consultationType: v.string(),
    consultationTitle: v.string(),
    framework: v.string(),
    duration: v.string(),
    name: v.string(),
    email: v.string(),
    company: v.optional(v.string()),
    phone: v.optional(v.string()),
    preferredDate: v.string(),
    preferredTime: v.string(),
    timezone: v.string(),
    message: v.string(),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const consultationId = await ctx.db.insert("consultations", {
      ...args,
      status: "pending",
      emailNotificationSent: false,
      confirmationEmailSent: false,
      createdAt: now,
      updatedAt: now,
    });

    // TODO: Future email notification integration
    // When email service is set up, send notification here
    // await sendEmailNotification(args.email, args);

    return consultationId;
  },
});

// Get all consultations (for admin)
export const getAllConsultations = query({
  args: {},
  handler: async (ctx) => {
    const consultations = await ctx.db
      .query("consultations")
      .withIndex("by_createdAt")
      .order("desc")
      .collect();

    return consultations;
  },
});

// Get consultations by status
export const getConsultationsByStatus = query({
  args: {
    status: v.string(),
  },
  handler: async (ctx, args) => {
    const consultations = await ctx.db
      .query("consultations")
      .withIndex("by_status", (q) => q.eq("status", args.status))
      .order("desc")
      .collect();

    return consultations;
  },
});

// Get a single consultation by ID
export const getConsultationById = query({
  args: {
    consultationId: v.id("consultations"),
  },
  handler: async (ctx, args) => {
    const consultation = await ctx.db.get(args.consultationId);
    return consultation;
  },
});

// Update consultation status
export const updateConsultationStatus = mutation({
  args: {
    consultationId: v.id("consultations"),
    status: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.consultationId, {
      status: args.status,
      updatedAt: Date.now(),
    });

    // TODO: Future email notification integration
    // When status changes to "confirmed", send confirmation email
    // if (args.status === "confirmed") {
    //   const consultation = await ctx.db.get(args.consultationId);
    //   await sendConfirmationEmail(consultation);
    // }

    return args.consultationId;
  },
});

// Update admin notes
export const updateAdminNotes = mutation({
  args: {
    consultationId: v.id("consultations"),
    adminNotes: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.consultationId, {
      adminNotes: args.adminNotes,
      updatedAt: Date.now(),
    });

    return args.consultationId;
  },
});

// Delete a consultation
export const deleteConsultation = mutation({
  args: {
    consultationId: v.id("consultations"),
  },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.consultationId);
  },
});

// Get consultation statistics (for admin dashboard)
export const getConsultationStats = query({
  args: {},
  handler: async (ctx) => {
    const allConsultations = await ctx.db.query("consultations").collect();

    const stats = {
      total: allConsultations.length,
      pending: allConsultations.filter((c) => c.status === "pending").length,
      confirmed: allConsultations.filter((c) => c.status === "confirmed").length,
      completed: allConsultations.filter((c) => c.status === "completed").length,
      cancelled: allConsultations.filter((c) => c.status === "cancelled").length,
    };

    return stats;
  },
});
