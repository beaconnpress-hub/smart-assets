import { NextResponse } from 'next/server';
import { createStory, getStories } from '@/lib/data-store';

export async function GET() {
  const stories = await getStories();
  return NextResponse.json(stories);
}

export async function POST(request: Request) {
  const body = await request.json();
  const story = await createStory(body);
  return NextResponse.json(story, { status: 201 });
}
