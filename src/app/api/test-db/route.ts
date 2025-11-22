import { createClient } from '@libsql/client';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const client = createClient({
      url: process.env.TURSO_DATABASE_URL!,
      authToken: process.env.TURSO_AUTH_TOKEN
    });

    // Test database connection
    await client.execute("SELECT 1");
    return NextResponse.json({ status: 'Turso database connected successfully' });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json({ error: 'Database connection failed' }, { status: 500 });
  }
}