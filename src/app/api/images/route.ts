import { NextRequest, NextResponse } from "next/server";
import { readdir, stat } from "fs/promises";
import { join } from "path";

const PUBLIC_DIR = join(process.cwd(), 'public');
const IMAGES_DIR = join(PUBLIC_DIR, 'images');
const BLOG_DIR = join(IMAGES_DIR, 'blog');

// Supported image extensions
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'];

export async function GET() {
  try {
    const imageFiles: string[] = [];
    
    try {
      // Read general images directory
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
      
      // Read blog images directory
      try {
        const blogFiles = await readdir(BLOG_DIR);
        
        for (const file of blogFiles) {
          const filePath = join(BLOG_DIR, file);
          const stats = await stat(filePath);
          
          if (stats.isFile()) {
            const ext = file.toLowerCase().substring(file.lastIndexOf('.'));
            if (IMAGE_EXTENSIONS.includes(ext)) {
              imageFiles.push(`/images/blog/${file}`);
            }
          }
        }
      } catch (error) {
        // Blog directory doesn't exist, ignore
        console.log('Blog images directory not found, skipping');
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