import { NextResponse } from 'next/server';
import { ConvexHttpClient } from "convex/browser";
import { api } from "@/convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

const SETTINGS_KEY = 'booking-widget';

export async function GET() {
  try {
    const result = await convex.query(api.settings.getByKey, { key: SETTINGS_KEY });
    
    if (result) {
      return NextResponse.json({ success: true, value: result.value });
    } else {
      return NextResponse.json({ success: true, value: '' });
    }
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch settings' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { value } = body;

    if (typeof value !== 'string') {
      return NextResponse.json({ success: false, error: 'Invalid value' }, { status: 400 });
    }

    await convex.mutation(api.settings.setSetting, {
      key: SETTINGS_KEY,
      value,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving settings:', error);
    return NextResponse.json({ success: false, error: 'Failed to save settings' }, { status: 500 });
  }
}
