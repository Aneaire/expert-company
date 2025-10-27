import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: NextRequest) {
  try {
    const { jsx, topic, author } = await request.json();

    if (!jsx || !topic) {
      return NextResponse.json(
        { error: "JSX content and topic are required" },
        { status: 400 }
      );
    }

    // Generate a filename based on the topic
    const sanitizedTopic = topic
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .slice(0, 50);
    
    const filename = `${sanitizedTopic}-${uuidv4().slice(0, 8)}.tsx`;
    const blogsDir = join(process.cwd(), "src", "app", "blogs");

    // Ensure the blogs directory exists
    await mkdir(blogsDir, { recursive: true });

    // Create the blog page component
    const authorInfo = author ? `
  <meta name="author" content="${author.name}" />` : '';

    const blogContent = `import { Metadata } from "next";

export const metadata: Metadata = {
  title: "${topic}",
  description: "AI-generated blog post about ${topic}",${authorInfo}
};

export default function BlogPage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        ${jsx}
      </div>
    </div>
  );
}
`;

    const filePath = join(blogsDir, filename);
    await writeFile(filePath, blogContent, "utf-8");

    return NextResponse.json({ 
      success: true,
      filename,
      path: `/blogs/${filename.replace('.tsx', '')}`
    });
  } catch (error) {
    console.error("Error saving blog:", error);
    return NextResponse.json(
      { error: "Failed to save blog" },
      { status: 500 }
    );
  }
}