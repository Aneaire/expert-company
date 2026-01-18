import { db } from '@/lib/db'
import { settings } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'

const SETTINGS_KEY = 'notification-emails'

export async function GET() {
  try {
    const result = await db.select().from(settings).where(eq(settings.key, SETTINGS_KEY))

    if (result.length > 0) {
      // Parse the JSON array of emails
      const emails = JSON.parse(result[0].value || '[]')
      return NextResponse.json({ success: true, emails })
    } else {
      // Default email if not configured
      return NextResponse.json({ success: true, emails: ['Nikosantiago.Zoobook@gmail.com'] })
    }
  } catch (error) {
    console.error('Error fetching notification emails:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch settings' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { emails } = body

    if (!Array.isArray(emails)) {
      return NextResponse.json({ success: false, error: 'Emails must be an array' }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const validEmails = emails.filter((email: string) => emailRegex.test(email.trim()))

    if (validEmails.length === 0) {
      return NextResponse.json({ success: false, error: 'At least one valid email is required' }, { status: 400 })
    }

    const value = JSON.stringify(validEmails)
    const existing = await db.select().from(settings).where(eq(settings.key, SETTINGS_KEY))

    if (existing.length > 0) {
      await db.update(settings)
        .set({ value, updatedAt: new Date() })
        .where(eq(settings.key, SETTINGS_KEY))
    } else {
      await db.insert(settings).values({
        id: crypto.randomUUID(),
        key: SETTINGS_KEY,
        value
      })
    }

    return NextResponse.json({ success: true, emails: validEmails })
  } catch (error) {
    console.error('Error saving notification emails:', error)
    return NextResponse.json({ success: false, error: 'Failed to save settings' }, { status: 500 })
  }
}
