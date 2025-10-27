import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { readdir } from "fs/promises";
import { join } from "path";

async function getBlogFiles() {
  try {
    const blogsDir = join(process.cwd(), "src", "app", "blogs");
    const files = await readdir(blogsDir);
    return files
      .filter(file => file.endsWith('.tsx') && file !== 'page.tsx')
      .map(file => ({
        filename: file,
        slug: file.replace('.tsx', ''),
        title: file.replace(/-/g, ' ').replace('.tsx', '').replace(/\b\w/g, l => l.toUpperCase())
      }));
  } catch (error) {
    console.error("Error reading blog files:", error);
    return [];
  }
}

export default async function BlogsPage() {
  const blogFiles = await getBlogFiles();

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">AI-Generated Blogs</h1>
          <p className="text-muted-foreground text-lg">
            Explore our collection of AI-generated blog posts with dynamic layouts
          </p>
        </div>

        {blogFiles.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <h3 className="text-xl font-semibold mb-2">No blogs yet</h3>
              <p className="text-muted-foreground mb-4">
                Start generating amazing blog posts with our AI-powered tool
              </p>
              <Button asChild>
                <Link href="/admin/generate-blogs">Generate Your First Blog</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogFiles.map((blog) => (
              <Card key={blog.slug} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
                  <CardDescription>
                    AI-generated blog post
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href={`/blogs/${blog.slug}`}>
                      Read More
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <Button asChild variant="outline">
            <Link href="/admin/generate-blogs">
              Generate New Blog
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}