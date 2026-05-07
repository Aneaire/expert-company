import { NextRequest, NextResponse } from "next/server";
import { unlink } from "fs/promises";
import { join } from "path";

const PUBLIC_DIR = join(process.cwd(), 'public');
const IMAGES_DIR = join(PUBLIC_DIR, 'images');
const BLOG_DIR = join(IMAGES_DIR, 'blog');

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ imageName: string }> }
) {
  try {
    const { imageName } = await params;
    
    // Validate filename to prevent directory traversal
    if (!imageName || imageName.includes('..') || imageName.includes('/') || imageName.includes('\\')) {
      return NextResponse.json(
        { error: 'Invalid filename' },
        { status: 400 }
      );
    }

    // Determine if it's a blog image or general image
    const filePath = imageName.includes('/blog/') 
      ? join(BLOG_DIR, imageName.split('/blog/').pop() || '')
      : join(IMAGES_DIR, imageName);
    
    try {
      await unlink(filePath);
    } catch (error) {
      return NextResponse.json(
        { error: 'Image not found or could not be deleted' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ 
      success: true,
      message: 'Image deleted successfully' 
    });

  } catch (error) {
    console.error('Error deleting image:', error);
    return NextResponse.json(
      { error: 'Failed to delete image' },
      { status: 500 }
    );
  }
}