import { NextResponse } from 'next/server';
import { updateAsset, deleteAsset, getAssets } from '@/lib/data-store';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const assets = await getAssets();
  const asset = assets.find((item) => item.id === id) ?? null;
  return NextResponse.json(asset, { status: asset ? 200 : 404 });
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const updated = await updateAsset(id, body);
  return NextResponse.json(updated ?? { error: 'Not found' }, { status: updated ? 200 : 404 });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deleted = await deleteAsset(id);
  return NextResponse.json({ deleted }, { status: deleted ? 200 : 404 });
}
