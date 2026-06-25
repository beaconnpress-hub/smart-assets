import { NextResponse } from 'next/server';
import { createAsset, getAssets } from '@/lib/data-store';

export async function GET() {
  const assets = await getAssets();
  return NextResponse.json(assets);
}

export async function POST(request: Request) {
  const body = await request.json();
  const asset = await createAsset(body);
  return NextResponse.json(asset, { status: 201 });
}
