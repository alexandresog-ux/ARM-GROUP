import { NextResponse } from 'next/server'
import { partnershipSchema } from '@/lib/validation'
import { handleInquiry } from '@/lib/forms'

export async function POST(request: Request): Promise<NextResponse> {
  return handleInquiry(request, partnershipSchema, 'partenariat')
}
