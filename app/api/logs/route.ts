import { NextResponse } from 'next/server'
import { getLogs } from '@/lib/logger'

export async function GET() {
  try {
    const logs = getLogs()
    return NextResponse.json({ logs })
  } catch (error: any) {
    return NextResponse.json({
      error: 'Failed to fetch logs',
      logs: []
    }, { status: 500 })
  }
}
