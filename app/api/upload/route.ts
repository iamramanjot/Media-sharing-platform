import { NextRequest, NextResponse } from 'next/server';
import { getUploadUrl } from '@/app/lib/s3';

export async function POST(request: NextRequest) {
  try {
    const { fileName, fileType } = await request.json();
    
    if (!fileName || !fileType) {
      return NextResponse.json(
        { error: 'fileName and fileType are required' },
        { status: 400 }
      );
    }

    const { uploadUrl, publicUrl, key } = await getUploadUrl(fileName, fileType);

    return NextResponse.json({
      uploadUrl,
      publicUrl,
      key,
    });
  } catch (error) {
    console.error('Upload URL generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate upload URL' },
      { status: 500 }
    );
  }
}
