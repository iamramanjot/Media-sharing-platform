import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/app/lib/db';

export async function GET() {
  try {
    const posts = db.getAllPosts();
    return NextResponse.json(posts);
  } catch (error) {
    console.error('Get posts error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch posts' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, userName, userAvatar, type, title, description, videoUrl, thumbnailUrl, content } = body;

    if (!userId || !userName || !type || !title) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const post = db.createPost({
      userId,
      userName,
      userAvatar,
      type,
      title,
      description: description || '',
      videoUrl,
      thumbnailUrl,
      content,
    });

    return NextResponse.json(post);
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    );
  }
}
