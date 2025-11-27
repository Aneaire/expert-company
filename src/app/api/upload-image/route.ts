import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { v4 as uuidv4 } from 'uuid';
import sharp from 'sharp';
import { auth, clerkClient } from '@clerk/nextjs/server';

const PUBLIC_DIR = join(process.cwd(), 'public');
const IMAGES_DIR = join(PUBLIC_DIR, 'images');
const BLOG_DIR = join(IMAGES_DIR, 'blog');

// Supported image types
const SUPPORTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];

export async function POST(request: NextRequest) {
  try {
    // Check authentication and admin role
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: "Authentication required" },
        { status: 401 }
      );
    }

    // Check if user has admin role
    const clerk = await clerkClient();
    const user = await clerk.users.getUser(userId);

    if (user.publicMetadata?.role !== 'admin') {
      return NextResponse.json(
        { error: "Admin access required" },
        { status: 403 }
      );
    }

    const formData = await request.formData();
    const file = formData.get('image') as File;
    const folder = formData.get('folder') as string || 'general';
    
    if (!file) {
      return NextResponse.json(
        { error: 'No image file provided' },
        { status: 400 }
      );
    }

    // Validate file type
    if (!SUPPORTED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Unsupported file type. Please upload JPG, PNG, GIF, or WebP images.' },
        { status: 400 }
      );
    }

    // Validate file size (10MB limit)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 10MB.' },
        { status: 400 }
      );
    }

    // Determine target directory
    const targetDir = folder === 'blog' ? BLOG_DIR : IMAGES_DIR;
    
    // Create directories if they don't exist
    try {
      await mkdir(IMAGES_DIR, { recursive: true });
      await mkdir(BLOG_DIR, { recursive: true });
    } catch (error) {
      // Directories might already exist, ignore error
    }

    // Generate unique filename
    const fileExtension = file.name.split('.').pop() || 'jpg';
    const uniqueFilename = `${uuidv4()}.${fileExtension}`;
    const filePath = join(targetDir, uniqueFilename);

    // Convert file to buffer and process
    const bytes = await file.arrayBuffer();
    const originalBuffer = Buffer.from(bytes) as Buffer;
    
    // Compress if image is larger than 3MB
    const compressionThreshold = 3 * 1024 * 1024; // 3MB
    let finalBuffer = originalBuffer;
    let compressed = false;
    
    if (file.size > compressionThreshold) {
      try {
        // Use Sharp for image compression
        finalBuffer = await sharp(originalBuffer)
          .resize({ width: 1920, height: 1920, fit: 'inside', withoutEnlargement: true })
          .jpeg({ quality: 80, progressive: true })
          .toBuffer();
        
        compressed = true;
        console.log(`Image compressed from ${(file.size / 1024 / 1024).toFixed(2)}MB to ${(finalBuffer.length / 1024 / 1024).toFixed(2)}MB`);
      } catch (error) {
        console.error('Compression failed, using original:', error);
        finalBuffer = originalBuffer;
      }
    }
    
    await writeFile(filePath, finalBuffer);

    // Return the public URL
     const publicUrl = folder === 'blog' ? `/images/blog/${uniqueFilename}` : `/images/${uniqueFilename}`;
    
    return NextResponse.json({ 
      success: true,
      url: publicUrl,
      filename: uniqueFilename,
      compressed: compressed,
      originalSize: `${(file.size / 1024 / 1024).toFixed(2)}MB`,
      compressedSize: compressed ? `${(finalBuffer.length / 1024 / 1024).toFixed(2)}MB` : null
    });

  } catch (error) {
    console.error('Error uploading image:', error);
    return NextResponse.json(
      { error: 'Failed to upload image' },
      { status: 500 }
    );
  }
}