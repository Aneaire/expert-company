import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { ConvexHttpClient } from 'convex/browser'
import { api } from '@/convex/_generated/api'
import { db } from '@/lib/db'
import { settings } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)

// Get notification email recipients from database
async function getNotificationEmails(): Promise<string[]> {
  try {
    const result = await db.select().from(settings).where(eq(settings.key, 'notification-emails'))
    if (result.length > 0) {
      return JSON.parse(result[0].value || '[]')
    }
  } catch (error) {
    console.error('Error fetching notification emails:', error)
  }
  // Default fallback
  return ['Nikosantiago.Zoobook@gmail.com']
}

export async function POST(request: NextRequest) {
  let submissionId: string | null = null

  try {
    const body = await request.json()
    const { name, email, subject, message, consultationType } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Compose the email subject
    const emailSubject = subject ||
      (consultationType
        ? `New Inquiry: ${consultationType}`
        : 'New Contact Form Submission')

    // Save submission to database first (as pending)
    submissionId = await convex.mutation(api.emailSubmissions.createSubmission, {
      name,
      email,
      message,
      consultationType: consultationType || undefined,
      subject: emailSubject,
      status: 'pending',
      emailSentToSupport: false,
      emailSentToUser: false,
    })

    // Create Zoho SMTP transporter
    const transporter = nodemailer.createTransport({
      host: process.env.ZOHO_SMTP_HOST || 'smtp.zoho.com',
      port: parseInt(process.env.ZOHO_SMTP_PORT || '465'),
      secure: true, // Use SSL
      auth: {
        user: process.env.ZOHO_EMAIL,
        pass: process.env.ZOHO_PASSWORD,
      },
    })

    let emailSentToSupport = false
    let emailSentToUser = false

    // Get notification recipients from database
    const notificationEmails = await getNotificationEmails()

    // Send email to support and notification recipients simultaneously
    const zohoEmail = process.env.ZOHO_EMAIL!
    const allRecipients = [zohoEmail, ...notificationEmails.filter(e => e !== zohoEmail)]

    try {
      await transporter.sendMail({
        from: `"Expert Solution Website" <${zohoEmail}>`,
        to: allRecipients,
        replyTo: email,
        subject: emailSubject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #4f46e5, #7c3aed); padding: 20px; border-radius: 10px 10px 0 0;">
              <h1 style="color: white; margin: 0; font-size: 24px;">New Contact Form Submission</h1>
            </div>
            <div style="background: #f8fafc; padding: 30px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 10px 10px;">
              ${consultationType ? `
                <div style="background: #eef2ff; border-left: 4px solid #4f46e5; padding: 12px 16px; margin-bottom: 20px; border-radius: 4px;">
                  <strong style="color: #4f46e5;">Consultation Type:</strong> ${consultationType}
                </div>
              ` : ''}
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 120px;">Name:</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #1e293b; font-weight: 500;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0; color: #64748b;">Email:</td>
                  <td style="padding: 12px 0; border-bottom: 1px solid #e2e8f0;">
                    <a href="mailto:${email}" style="color: #4f46e5; text-decoration: none;">${email}</a>
                  </td>
                </tr>
              </table>
              <div style="margin-top: 24px;">
                <h3 style="color: #1e293b; margin: 0 0 12px 0; font-size: 16px;">Message:</h3>
                <div style="background: white; border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; color: #334155; line-height: 1.6;">
                  ${message.replace(/\n/g, '<br>')}
                </div>
              </div>
              <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center;">
                <a href="mailto:${email}" style="display: inline-block; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 500;">
                  Reply to ${name}
                </a>
              </div>
            </div>
          </div>
        `,
        text: `
New Contact Form Submission
${consultationType ? `\nConsultation Type: ${consultationType}` : ''}

Name: ${name}
Email: ${email}

Message:
${message}
        `.trim(),
      })
      emailSentToSupport = true
    } catch (err) {
      console.error('Error sending email to support:', err)
    }

    // Send confirmation email to the user
    try {
      await transporter.sendMail({
        from: `"Expert Solution" <${zohoEmail}>`,
        to: email,
        subject: 'We received your message - Expert Solution',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #4f46e5, #7c3aed); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px;">Thank You!</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0;">We've received your message</p>
            </div>
            <div style="background: #f8fafc; padding: 30px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 10px 10px;">
              <p style="color: #334155; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                Hi ${name},
              </p>
              <p style="color: #334155; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                Thank you for reaching out to Expert Solution. We've received your inquiry${consultationType ? ` regarding <strong>${consultationType}</strong>` : ''} and our team will review it shortly.
              </p>
              <p style="color: #334155; font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
                We typically respond within <strong>24 hours</strong> during business days. In the meantime, feel free to explore our services or book a consultation directly on our website.
              </p>
              <div style="background: #eef2ff; border-radius: 8px; padding: 20px; margin: 24px 0;">
                <p style="color: #4f46e5; font-weight: 600; margin: 0 0 8px 0;">Your Message:</p>
                <p style="color: #475569; margin: 0; line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
              </div>
              <div style="text-align: center; margin-top: 24px;">
                <a href="https://expertsolutionoutsourcingbpo.com/contact" style="display: inline-block; background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 14px 28px; border-radius: 8px; text-decoration: none; font-weight: 500;">
                  Book a Consultation
                </a>
              </div>
              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e2e8f0; text-align: center; color: #64748b; font-size: 14px;">
                <p style="margin: 0;">Best regards,<br><strong style="color: #1e293b;">The Expert Solution Team</strong></p>
              </div>
            </div>
          </div>
        `,
        text: `
Hi ${name},

Thank you for reaching out to Expert Solution. We've received your inquiry${consultationType ? ` regarding ${consultationType}` : ''} and our team will review it shortly.

We typically respond within 24 hours during business days.

Your Message:
${message}

Best regards,
The Expert Solution Team
        `.trim(),
      })
      emailSentToUser = true
    } catch (err) {
      console.error('Error sending confirmation email to user:', err)
    }

    // Update database with final status
    const finalStatus = emailSentToSupport && emailSentToUser ? 'sent' :
                        emailSentToSupport || emailSentToUser ? 'partial' : 'failed'

    if (submissionId) {
      await convex.mutation(api.emailSubmissions.updateSubmissionStatus, {
        id: submissionId as any,
        status: finalStatus,
        emailSentToSupport,
        emailSentToUser,
      })
    }

    if (!emailSentToSupport && !emailSentToUser) {
      return NextResponse.json(
        { error: 'Failed to send email. Your message has been saved and we will contact you.' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true, message: 'Email sent successfully' })
  } catch (error) {
    console.error('Error in email submission:', error)

    // Update database with error if we have a submission ID
    if (submissionId) {
      try {
        await convex.mutation(api.emailSubmissions.updateSubmissionStatus, {
          id: submissionId as any,
          status: 'failed',
          errorMessage: error instanceof Error ? error.message : 'Unknown error',
        })
      } catch (dbError) {
        console.error('Error updating submission status:', dbError)
      }
    }

    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    )
  }
}
