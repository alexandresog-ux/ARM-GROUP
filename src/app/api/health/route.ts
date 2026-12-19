import { NextResponse } from 'next/server'

export function GET(): NextResponse {
  return NextResponse.json({
    status: 'ok',
    service: 'arm-group',
    timestamp: new Date().toISOString(),
    uptime: Math.round(process.uptime()),
  })
}
