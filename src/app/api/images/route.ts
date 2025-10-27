import { NextRequest, NextResponse } from "next/server";
import { readdir, stat } from "fs/promises";
import { join } from "path";

const PUBLIC_DIR = join(process.cwd(), 'public');
const IMAGES_DIR = join(PUBLIC_DIR, 'images');

// Supported image extensions
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];

export async function GET() {
  try {
    const imageFiles: string[] = [];
    
    try {
      const files = await readdir(IMAGES_DIR);
      
      for (const file of files) {
        const filePath = join(IMAGES_DIR, file);
        const stats = await stat(filePath);
        
        if (stats.isFile()) {
          const ext = file.toLowerCase().substring(file.lastIndexOf('.'));
          if (IMAGE_EXTENSIONS.includes(ext)) {
            imageFiles.push(`/images/${file}`);
          }
        }
      }
    } catch (error) {
      // Directory doesn't exist, return empty array
      console.log('Images directory not found, returning empty array');
    }
    
    return NextResponse.json(imageFiles);
  } catch (error) {
    console.error('Error reading images:', error);
    return NextResponse.json(
      { error: 'Failed to read images' },
      { status: 500 }
    );
  }
}