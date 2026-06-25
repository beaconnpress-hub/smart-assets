import { NextResponse } from 'next/server';
import { updateStory, deleteStory, getStories } from '@/lib/data-store';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const stories = await getStories();
  const story = stories.find((item) => item.id === id) ?? null;
  return NextResponse.json(story, { status: story ? 200 : 404 });
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const updated = await updateStory(id, body);
  return NextResponse.json(updated ?? { error: 'Not found' }, { status: updated ? 200 : 404 });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deleted = await deleteStory(id);
  return NextResponse.json({ deleted }, { status: deleted ? 200 : 404 });
}
