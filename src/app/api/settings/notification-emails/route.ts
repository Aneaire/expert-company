import { ConvexHttpClient } from 'convex/browser'
import { api } from '@/convex/_generated/api'
import { NextResponse } from 'next/server'

const SETTINGS_KEY = 'notification-emails'

function getConvexClient() {
  return new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)
}

export async function GET() {
  try {
    const convex = getConvexClient()
    const result = await convex.query(api.settings.getByKey, { key: SETTINGS_KEY })

    if (result) {
      const emails = JSON.parse((result as any).value || '[]')
      return NextResponse.json({ success: true, emails })
    } else {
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

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const validEmails = emails.filter((email: string) => emailRegex.test(email.trim()))

    if (validEmails.length === 0) {
      return NextResponse.json({ success: false, error: 'At least one valid email is required' }, { status: 400 })
    }

    const convex = getConvexClient()
    await convex.mutation(api.settings.setSetting, {
      key: SETTINGS_KEY,
      value: JSON.stringify(validEmails),
    })

    return NextResponse.json({ success: true, emails: validEmails })
  } catch (error) {
    console.error('Error saving notification emails:', error)
    return NextResponse.json({ success: false, error: 'Failed to save settings' }, { status: 500 })
  }
}
