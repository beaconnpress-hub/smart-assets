import { NextResponse } from 'next/server';
import { createLead } from '@/lib/data-store';

export async function POST(request: Request) {
  const body = await request.json();
  const lead = await createLead(body);
  return NextResponse.json(lead, { status: 201 });
}
