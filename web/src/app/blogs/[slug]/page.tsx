import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { getBlogBySlug, getAllBlogSlugs, getRelatedBlogs } from '@/lib/db/build-utils';
import { BlogAdmin } from '@/components/blog-admin';
import { BlogFAQ } from '@/components/blog-faq';
import { BlogRelatedPosts } from '@/components/blog-related-posts';
import Script from 'next/script';

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Blog type for Convex data
interface BlogData {
  title: string;
  description?: string | null;
  content: string;
  featuredImage?: string | null;
  publishedAt?: number | null;
  updatedAt?: number | null;
  readingTime?: number | null;
  author?: { name: string } | null;
  focusKeyword?: string | null;
  keywords?: string | null;
  category?: string | null;
  faqs?: Array<{question: string, answer: string}> | null;
}

// Helper function to generate JSON-LD structured data
function generateJsonLd(blog: BlogData, slug: string) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com';
  const blogUrl = `${baseUrl}/blogs/${slug}`;

  const safeDateToISOString = (date: number | null | undefined): string => {
    if (!date) return new Date().toISOString();
    try {
      const d = new Date(date);
      if (isNaN(d.getTime())) return new Date().toISOString();
      return d.toISOString();
    } catch {
      return new Date().toISOString();
    }
  };

  // Build keywords array for schema
  const keywordsArray: string[] = [];
  if (blog.focusKeyword) keywordsArray.push(blog.focusKeyword);
  if (blog.keywords) keywordsArray.push(...blog.keywords.split(',').map(k => k.trim()));

  // Article Schema
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.description || `Read ${blog.title} - Expert Solution Outsourcing Blog`,
    image: blog.featuredImage ? `${baseUrl}${blog.featuredImage}` : `${baseUrl}/images/og-default.jpg`,
    datePublished: safeDateToISOString(blog.publishedAt),
    dateModified: safeDateToISOString(blog.updatedAt),
    author: {
      '@type': 'Person',
      name: blog.author?.name || 'Expert Solution Team',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Expert Solution Outsourcing',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/favicon.jpg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': blogUrl,
    },
    wordCount: blog.content.split(/\s+/).length,
    timeRequired: `PT${blog.readingTime || 5}M`,
    ...(keywordsArray.length > 0 && { keywords: keywordsArray.join(', ') }),
    ...(blog.category && { articleSection: blog.category }),
  };

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blog',
        item: `${baseUrl}/blogs`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: blog.title,
        item: blogUrl,
      },
    ],
  };

  // Organization Schema
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Expert Solution Outsourcing',
    url: baseUrl,
    logo: `${baseUrl}/favicon.jpg`,
    description: 'Streamline operations, scale marketing, and accelerate growth with our proprietary frameworks.',
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'support@expertsolutionoutsourcingbpo.com',
      contactType: 'customer service',
    },
    sameAs: [],
  };

  return { articleSchema, breadcrumbSchema, organizationSchema };
}

// Enable Incremental Static Regeneration (ISR)
export const revalidate = 3600;

// Generate static params for all blog pages at build time
export async function generateStaticParams() {
  try {
    const slugs = await getAllBlogSlugs();
    return slugs;
  } catch (error) {
    console.error('Error generating static params for blogs:', error);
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

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.expertsolutionoutsourcingbpo.com';
    const blogUrl = `${baseUrl}/blogs/${slug}`;

    const safeDateToISOString = (date: number | Date | undefined): string | undefined => {
      if (!date) return undefined;
      try {
        const d = typeof date === 'number' ? new Date(date) : date;
        if (isNaN(d.getTime())) return undefined;
        return d.toISOString();
      } catch {
        return undefined;
      }
    };

    const publishedTime = safeDateToISOString(blog.publishedAt);
    const modifiedTime = safeDateToISOString(blog.updatedAt);

    const keywordsArray: string[] = [];
    if (blog.focusKeyword) keywordsArray.push(blog.focusKeyword);
    if (blog.keywords) keywordsArray.push(...blog.keywords.split(',').map((k: string) => k.trim()));
    keywordsArray.push('Expert Solution', 'Outsourcing', 'Business Solutions');
    if (blog.category) keywordsArray.push(blog.category);

    return {
      title: blog.title,
      description: blog.description || `Read ${blog.title} - Expert Solution Outsourcing Blog`,
      keywords: keywordsArray,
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
        'article:section': blog.category || 'Blog',
        'article:tag': blog.focusKeyword || 'Business Solutions',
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
  const { slug } = await params;

  let blog;
  let relatedPosts: Array<{slug: string, title: string, description?: string, readingTime?: number, featuredImage?: string}> = [];
  
  try {
    blog = await getBlogBySlug(slug);
    if (blog) {
      relatedPosts = await getRelatedBlogs(
        slug,
        blog.category || null,
        blog.focusKeyword || null
      );
    }
  } catch (error) {
    console.error('Error loading blog:', error);
    notFound();
  }

  if (!blog) {
    notFound();
  }

  // Generate JSON-LD structured data
  const { articleSchema, breadcrumbSchema, organizationSchema } = generateJsonLd(blog, slug);

  return (
    <>
      {/* JSON-LD Structured Data for SEO */}
      <Script
        id="article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      <div className="min-h-screen bg-black">
        <Header />
        
        {/* Blog Content - Full article (TOC is now included in generated content) */}
        <div dangerouslySetInnerHTML={{ __html: blog.content }} suppressHydrationWarning />

        {/* FAQ Section */}
        {blog.faqs && blog.faqs.length > 0 && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <BlogFAQ faqs={blog.faqs} />
          </div>
        )}

        {/* Admin functionality - client component */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <BlogAdmin
            blogSlug={slug}
            blogTitle={blog.title}
            blogContent={blog.content}
          />
        </div>

        {/* Related Posts */}
        <div className="px-4 sm:px-6">
          <BlogRelatedPosts posts={relatedPosts} />
        </div>
      </div>

      <Footer />
    </>
  );
}
