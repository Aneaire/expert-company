import { db } from '@/lib/db'
import { settings } from '@/lib/db/schema'
import { eq } from 'drizzle-orm'
import { NextResponse } from 'next/server'

const SETTINGS_KEY = 'booking-widget'

export async function GET() {
  try {
    const result = await db.select().from(settings).where(eq(settings.key, SETTINGS_KEY))
    
    if (result.length > 0) {
      return NextResponse.json({ success: true, value: result[0].value })
    } else {
      return NextResponse.json({ success: true, value: '' })
    }
  } catch (error) {
    console.error('Error fetching settings:', error)
    return NextResponse.json({ success: false, error: 'Failed to fetch settings' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { value } = body

    if (typeof value !== 'string') {
      return NextResponse.json({ success: false, error: 'Invalid value' }, { status: 400 })
    }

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

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error saving settings:', error)
    return NextResponse.json({ success: false, error: 'Failed to save settings' }, { status: 500 })
  }
}
