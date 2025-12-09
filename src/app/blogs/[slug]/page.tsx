import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Header } from '@/components/header';
import { getBlogBySlug, getAllBlogSlugs } from '@/lib/db/build-utils';
import { BlogAdmin } from '@/components/blog-admin';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Enable Incremental Static Regeneration (ISR)
// Regenerate page every 1 hour (3600 seconds) after first request
export const revalidate = 3600;

// Generate static params for all blog pages at build time
export async function generateStaticParams() {
  try {
    const slugs = await getAllBlogSlugs();
    return slugs;
  } catch (error) {
    console.error('Error generating static params for blogs:', error);
    // Return empty array if database is not available during build
    return [];
  }
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const blog = await getBlogBySlug(slug);

    if (!blog) {
      return {
        title: 'Blog Not Found',
        description: 'The requested blog post could not be found.',
      };
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://expert-solution.vercel.app';
    const blogUrl = `${baseUrl}/blogs/${slug}`;

    // Helper function to safely convert dates
    const safeDateToISOString = (date: any): string | undefined => {
      if (!date) return undefined;
      try {
        const d = new Date(date);
        if (isNaN(d.getTime())) return undefined;
        return d.toISOString();
      } catch {
        return undefined;
      }
    };

    const publishedTime = safeDateToISOString(blog.publishedAt);
    const modifiedTime = safeDateToISOString(blog.updatedAt);

    return {
      title: blog.title,
      description: blog.description || `Read ${blog.title} - Expert Solution Outsourcing Blog`,
      keywords: ['Expert Solution', 'Outsourcing', 'Business Solutions', blog.title],
      authors: blog.author ? [{ name: blog.author.name }] : undefined,
      openGraph: {
        title: blog.title,
        description: blog.description || `Read ${blog.title} - Expert Solution Outsourcing Blog`,
        url: blogUrl,
        siteName: 'Expert Solution Outsourcing',
        images: blog.featuredImage ? [
          {
            url: blog.featuredImage,
            width: 1200,
            height: 630,
            alt: blog.title,
          }
        ] : undefined,
        locale: 'en_US',
        type: 'article',
        publishedTime,
        modifiedTime,
        authors: blog.author ? [blog.author.name] : undefined,
      },
      twitter: {
        card: 'summary_large_image',
        title: blog.title,
        description: blog.description || `Read ${blog.title} - Expert Solution Outsourcing Blog`,
        images: blog.featuredImage ? [blog.featuredImage] : undefined,
      },
      alternates: {
        canonical: blogUrl,
      },
      other: {
        ...(publishedTime && { 'article:published_time': publishedTime }),
        ...(modifiedTime && { 'article:modified_time': modifiedTime }),
        ...(blog.author?.name && { 'article:author': blog.author.name }),
        'article:section': 'Blog',
        'article:tag': 'Business Solutions',
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Expert Solution Outsourcing - Blog',
      description: 'Expert business solutions and outsourcing services.',
    };
  }
}

export default async function BlogPage({ params }: PageProps) {
  try {
    const { slug } = await params;
    const blog = await getBlogBySlug(slug);

    if (!blog) {
      notFound();
    }

    return (
      <div className="min-h-screen bg-black">
        <Header />
        <div dangerouslySetInnerHTML={{ __html: blog.content }} />

        {/* Admin functionality - client component */}
        <BlogAdmin
          blogSlug={slug}
          blogTitle={blog.title}
          blogContent={blog.content}
        />
      </div>
    );
  } catch (error) {
    console.error('Error loading blog:', error);
    notFound();
  }
}